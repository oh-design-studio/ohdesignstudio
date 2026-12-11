import Link from "next/link";
import Container from "@/components/layout/Container";

export default function Footer() {
  return (
    <div className="w-full">
      {/* Top 2 Bar Buttons */}
      <div className="w-full border-t border-slate-300 bg-white text-black">
        <Link
          href="/contact"
          className="block w-full hover:bg-[#F7D517]"
        >
          <Container className="py-5 flex items-center justify-between">
            <span className="text-base font-medium">Get In Touch</span>
          </Container>
        </Link>
      </div>

      <div className="w-full border-t border-slate-300 bg-white text-black">
        <Link
          href="/career"
          className="block w-full hover:bg-[#F7D517]"
        >
          <Container className="py-5 flex items-center justify-between">
            <span className="text-base font-medium">Join Our Team</span>
          </Container>
        </Link>
      </div>

      {/* Main Yellow Footer */}
      <footer className="w-full bg-[#F7D517] text-black pt-12 md:pt-16">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
            {/* Tagline */}
            <div>
              <h2 className="font-display text-3xl md:text-[2.25rem] font-bold leading-tight text-black">
                Ready To Elevate
                <br />
                With The Right Team?
              </h2>
            </div>

            {/* Navigation */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-black">Navigation</h3>
              <div className="flex gap-10">
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link href="/" className="text-black hover:text-white">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link href="/about_us" className="text-black hover:text-white">
                      About
                    </Link>
                  </li>
                  <li>
                    <Link href="/portfolio" className="text-black hover:text-white">
                      Work
                    </Link>
                  </li>
                  <li>
                    <Link href="/services" className="text-black hover:text-white">
                      Services
                    </Link>
                  </li>
                </ul>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link href="/blog" className="text-black hover:text-white">
                      Blog
                    </Link>
                  </li>
                  <li>
                    <Link href="/career" className="text-black hover:text-white">
                      Career
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact" className="text-black hover:text-white">
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* Contact */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-black">Contact</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="tel:+919820854943"
                    className="text-black hover:text-white"
                  >
                    +91 98208 54943
                  </a>
                </li>
                <li>
                  <a
                    href="tel:02226616280"
                    className="text-black hover:text-white"
                  >
                    022 26616280
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:letstalk@ohdesignstudio.com"
                    className="text-black hover:text-white"
                  >
                    letstalk@ohdesignstudio.com
                  </a>
                </li>
              </ul>
            </div>

            {/* Location & Socials */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-black">Location</h3>
              <address className="not-italic text-sm leading-relaxed text-black">
                <a
                  href="https://share.google/ZV2j9U5lkyPWC5RkP"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Makani Centre, 402, 35th Rd,
                  <br />
                  Linking Rd, Bandra West, Mumbai
                </a>
              </address>

              <div className="flex gap-3 pt-1">
                <a
                  href="https://www.instagram.com/oh.design.studio/"
                  aria-label="Instagram"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-75"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="#000000"
                    className="w-7 h-7"
                    viewBox="-143 145 512 512"
                  >
                    <g>
                      <path d="M183,401c0,38.6-31.4,70-70,70c-38.6,0-70-31.4-70-70c0-9.3,1.9-18.2,5.2-26.3H10v104.8C10,493,21,504,34.5,504h157c13.5,0,24.5-11,24.5-24.5V374.7h-38.2C181.2,382.8,183,391.7,183,401z" />
                      <polygon points="211.4,345.9 211.4,308.1 211.4,302.5 205.8,302.5 168,302.6 168.2,346" />
                      <path d="M113,446c24.8,0,45.1-20.2,45.1-45.1c0-9.8-3.2-18.9-8.5-26.3c-8.2-11.3-21.5-18.8-36.5-18.8s-28.3,7.4-36.5,18.8c-5.3,7.4-8.5,16.5-8.5,26.3C68,425.8,88.2,446,113,446z" />
                      <path d="M-143,145v512h512V145H-143z M241,374.7v104.8c0,27.3-22.2,49.5-49.5,49.5h-157C7.2,529-15,506.8-15,479.5V374.7v-52.3c0-27.3,22.2-49.5,49.5-49.5h157c27.3,0,49.5,22.2,49.5,49.5V374.7z" />
                    </g>
                  </svg>
                </a>

                <a
                  href="https://www.linkedin.com/company/oh-design-studio/"
                  aria-label="LinkedIn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-75"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="#000000"
                    className="w-7 h-7"
                    viewBox="0 0 32 32"
                  >
                    <g>
                      <path d="M17.303,14.365c0.012-0.015,0.023-0.031,0.031-0.048v0.048H17.303z M32,0v32H0V0H32L32,0z M9.925,12.285H5.153v14.354h4.772V12.285z M10.237,7.847c-0.03-1.41-1.035-2.482-2.668-2.482c-1.631,0-2.698,1.072-2.698,2.482c0,1.375,1.035,2.479,2.636,2.479h0.031C9.202,10.326,10.237,9.222,10.237,7.847z M27.129,18.408c0-4.408-2.355-6.459-5.494-6.459c-2.531,0-3.664,1.391-4.301,2.368v-2.032h-4.77c0.061,1.346,0,14.354,0,14.354h4.77v-8.016c0-0.434,0.031-0.855,0.157-1.164c0.346-0.854,1.132-1.746,2.448-1.746c1.729,0,2.418,1.314,2.418,3.246v7.68h4.771L27.129,18.408L27.129,18.408z" />
                    </g>
                  </svg>
                </a>

                <a
                  href="https://x.com/ohdesignstudio"
                  aria-label="Twitter"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-75"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="#000000"
                    className="w-7 h-7"
                    viewBox="-143 145 512 512"
                  >
                    <path d="M-143,145v512h512V145H-143z M215.2,361.2c0.1,2.2,0.1,4.5,0.1,6.8c0,69.5-52.9,149.7-149.7,149.7c-29.7,0-57.4-8.7-80.6-23.6c4.1,0.5,8.3,0.7,12.6,0.7c24.6,0,47.3-8.4,65.3-22.5c-23-0.4-42.5-15.6-49.1-36.5c3.2,0.6,6.5,0.9,9.9,0.9c4.8,0,9.5-0.6,13.9-1.9C13.5,430-4.6,408.7-4.6,383.2v-0.6c7.1,3.9,15.2,6.3,23.8,6.6c-14.1-9.4-23.4-25.6-23.4-43.8c0-9.6,2.6-18.7,7.1-26.5c26,31.9,64.7,52.8,108.4,55c-0.9-3.8-1.4-7.8-1.4-12c0-29,23.6-52.6,52.6-52.6c15.1,0,28.8,6.4,38.4,16.6c12-2.4,23.2-6.7,33.4-12.8c-3.9,12.3-12.3,22.6-23.1,29.1c10.6-1.3,20.8-4.1,30.2-8.3C234.4,344.5,225.5,353.7,215.2,361.2z" />
                  </svg>
                </a>

                <a
                  href="https://www.behance.net/ohdesignstudio"
                  aria-label="Behance"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-75"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="#000000"
                    className="w-7 h-7"
                    viewBox="0 0 512 512"
                  >
                    <g>
                      <path d="M214.3,266.1c-3.8-1.7-9-2.6-15.8-2.7h-39v42.2H198c6.9,0,12.2-0.9,16-2.8c7-3.5,10.4-10,10.4-19.7C224.4,274.9,221,269.2,214.3,266.1z" />
                      <path d="M344.1,244.5c-4.9-4.2-11-6.3-18.2-6.3c-7.8,0-13.9,2.2-18.3,6.7c-4.3,4.5-7,10.5-8.2,18.1h52.7C351.7,254.9,348.9,248.8,344.1,244.5z" />
                      <path d="M214.8,233.3c4.3-2.6,6.4-7.3,6.4-13.9c0-7.4-2.8-12.2-8.5-14.6c-4.9-1.6-11.1-2.5-18.7-2.5h-34.4v34.9H198C204.9,237.3,210.4,236,214.8,233.3z" />
                      <path d="M0,0v512h512V0L0,0L0,0z M291.6,182.3h67.8V202h-67.8L291.6,182.3L291.6,182.3z M250.7,310.6c-3,4.9-6.7,9.1-11.2,12.4c-5,3.9-11,6.5-17.9,8c-6.9,1.4-14.3,2.1-22.4,2.1H128V174.9h76.5c19.3,0.3,33,5.9,41,16.9c4.8,6.7,7.2,14.8,7.2,24.2c0,9.6-2.4,17.4-7.3,23.3c-2.7,3.3-6.8,6.3-12.1,9c8.1,3,14.2,7.6,18.3,14s6.2,14.1,6.2,23.2C257.8,294.7,255.4,303.1,250.7,310.6z M384,283.2h-85.2c0.5,11.7,4.5,20,12.2,24.7c4.7,2.9,10.3,4.4,16.9,4.4c6.9,0,12.6-1.8,17-5.4c2.4-1.9,4.5-4.6,6.3-8.1h31.2c-0.8,6.9-4.6,14-11.3,21.2c-10.5,11.4-25.1,17.1-44,17.1c-15.6,0-29.3-4.8-41.2-14.4c-11.9-9.6-17.9-25.2-17.9-46.8c0-20.3,5.4-35.8,16.1-46.6c10.8-10.8,24.7-16.2,41.8-16.2c10.2,0,19.4,1.8,27.5,5.5c8.2,3.6,14.9,9.4,20.2,17.3c4.8,6.9,7.9,15,9.3,24.2C383.8,265.4,384.1,273.1,384,283.2z" />
                    </g>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="overflow-hidden pt-6 md:pt-8">
            <h2 className="font-display text-black text-[clamp(4.5rem,20vw,19rem)] leading-[0.82] font-bold text-center tracking-tighter select-none translate-y-[28%]">
              let’s talk
            </h2>
          </div>
        </Container>
      </footer>
    </div>
  );
}
