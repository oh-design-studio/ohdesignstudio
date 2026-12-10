import { cn } from "@/lib/utils";

export default function Section({
  className,
  children,
  id,
}: {
  className?: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={cn("w-full py-16 md:py-24 lg:py-28", className)}
    >
      {children}
    </section>
  );
}
