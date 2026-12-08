import fs from "node:fs";
import readline from "node:readline";

export type SqlRow = Record<string, string | number | null>;

function unescapeSqlString(raw: string): string {
  let out = "";
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (ch === "\\" && i + 1 < raw.length) {
      const next = raw[i + 1];
      switch (next) {
        case "0":
          out += "\0";
          break;
        case "b":
          out += "\b";
          break;
        case "n":
          out += "\n";
          break;
        case "r":
          out += "\r";
          break;
        case "t":
          out += "\t";
          break;
        case "Z":
          out += "\x1a";
          break;
        case "\\":
        case "'":
        case '"':
          out += next;
          break;
        default:
          out += next;
      }
      i++;
    } else {
      out += ch;
    }
  }
  return out;
}

function parseValueToken(token: string): string | number | null {
  const trimmed = token.trim();
  if (trimmed.toUpperCase() === "NULL") return null;
  if (trimmed.startsWith("'") && trimmed.endsWith("'")) {
    return unescapeSqlString(trimmed.slice(1, -1));
  }
  if (/^-?\d+$/.test(trimmed)) {
    const n = Number(trimmed);
    return Number.isSafeInteger(n) ? n : trimmed;
  }
  if (/^-?\d+\.\d+$/.test(trimmed)) {
    return Number(trimmed);
  }
  return trimmed;
}

function parseInsertStatement(
  stmt: string,
  targetTables: Set<string>
): { table: string; rows: SqlRow[] } | null {
  const headerMatch = stmt.match(
    /^INSERT\s+(?:IGNORE\s+)?INTO\s+`?([a-zA-Z0-9_]+)`?\s*\(([^)]+)\)\s*VALUES\s*([\s\S]*);$/i
  );
  if (!headerMatch) return null;

  const table = headerMatch[1];
  if (!targetTables.has(table)) return null;

  const columns = headerMatch[2]
    .split(",")
    .map((c) => c.trim().replace(/^`|`$/g, ""));

  const valuesStr = headerMatch[3];
  const rows: SqlRow[] = [];

  let i = 0;
  const len = valuesStr.length;

  while (i < len) {
    // Seek opening '('
    while (i < len && valuesStr[i] !== "(") i++;
    if (i >= len) break;
    i++; // skip '('

    const vals: (string | number | null)[] = [];
    let current = "";
    let inString = false;

    while (i < len) {
      const ch = valuesStr[i];
      if (inString) {
        if (ch === "\\" && i + 1 < len) {
          current += ch + valuesStr[i + 1];
          i += 2;
          continue;
        }
        if (ch === "'") {
          // Handle SQL doubled quote '' inside string
          if (i + 1 < len && valuesStr[i + 1] === "'") {
            current += "\\'";
            i += 2;
            continue;
          }
          inString = false;
          current += ch;
          i++;
          continue;
        }
        current += ch;
        i++;
      } else {
        if (ch === "'") {
          inString = true;
          current += ch;
          i++;
          continue;
        }
        if (ch === ",") {
          vals.push(parseValueToken(current));
          current = "";
          i++;
          continue;
        }
        if (ch === ")") {
          vals.push(parseValueToken(current));
          i++;
          break;
        }
        current += ch;
        i++;
      }
    }

    if (vals.length === columns.length) {
      const row: SqlRow = {};
      for (let c = 0; c < columns.length; c++) {
        row[columns[c]] = vals[c];
      }
      rows.push(row);
    }
  }

  return { table, rows };
}

/**
 * Streams a phpMyAdmin `.sql` dump and extracts INSERT rows only for `tables`.
 */
export async function parseSqlDumpTables(
  sqlFilePath: string,
  tables: string[]
): Promise<Record<string, SqlRow[]>> {
  const targetSet = new Set(tables);
  const result: Record<string, SqlRow[]> = {};
  for (const t of tables) result[t] = [];

  const stream = fs.createReadStream(sqlFilePath, { encoding: "utf8" });
  const rl = readline.createInterface({ input: stream, crlfDelay: Infinity });

  let collecting = false;
  let buffer = "";
  let inString = false;

  for await (const line of rl) {
    if (!collecting) {
      const match = line.match(
        /^INSERT\s+(?:IGNORE\s+)?INTO\s+`?([a-zA-Z0-9_]+)`?/i
      );
      if (!match || !targetSet.has(match[1])) {
        continue;
      }
      collecting = true;
      buffer = line;
      inString = false;
    } else {
      buffer += "\n" + line;
    }

    // Track quote state across multi-line INSERT statements
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (inString) {
        if (ch === "\\") {
          i++;
        } else if (ch === "'") {
          if (i + 1 < line.length && line[i + 1] === "'") {
            i++;
          } else {
            inString = false;
          }
        }
      } else if (ch === "'") {
        inString = true;
      }
    }

    if (!inString && line.trimEnd().endsWith(";")) {
      const parsed = parseInsertStatement(buffer.trim(), targetSet);
      if (parsed) {
        result[parsed.table].push(...parsed.rows);
      }
      collecting = false;
      buffer = "";
    }
  }

  return result;
}
