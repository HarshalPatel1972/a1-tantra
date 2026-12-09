import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#2C201A] dark:bg-[#140F0D] text-[#F5ECE2] pt-12 md:pt-16 pb-6 md:pb-8 border-t border-[#D4AF37]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* BRAND STATEMENT */}
        <div className="mb-12 pb-12 border-b border-[#D4AF37]/20 flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo-main.webp"
              alt="A1 Tantra Logo"
              width={40}
              height={40}
              className="w-10 h-10 object-contain"
            />
            <span
              className="text-2xl font-bold tracking-wider text-[#E8C85A]"
              style={{ fontFamily: '"Vegawanty", sans-serif' }}
            >
              A1 TANTRA
            </span>
          </div>
          <p className="font-body text-sm text-[#F5ECE2]/80 max-w-lg text-center md:text-right leading-relaxed">
            Preserving classical lineage-based tantric practices through individual in-person consultations, structured energy work, and authentic practitioner guidance across India.
          </p>
        </div>

        {/* TOP GRID */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-6 mb-12">
          <div>
            <h4 className="font-title text-lg font-bold mb-4 text-[#E8C85A]">Tantra Paths</h4>
            <ul className="space-y-2 text-sm font-body text-[#F5ECE2]/90">
              <li>
                <Link href="/carya-tantra" className="hover:text-[#E8C85A] transition-colors">
                  Kaya Tantra
                </Link>
              </li>
              <li>
                <Link href="/kriya-tantra" className="hover:text-[#E8C85A] transition-colors">
                  Energy Healing
                </Link>
              </li>
              <li>
                <Link href="/yoga-tantra" className="hover:text-[#E8C85A] transition-colors">
                  Soul Tantra
                </Link>
              </li>
              <li>
                <Link href="/anuttarayoga-tantra" className="hover:text-[#E8C85A] transition-colors">
                  Divine Tantra
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-title text-lg font-bold mb-4 text-[#E8C85A]">Core Services</h4>
            <ul className="space-y-2 text-sm font-body text-[#F5ECE2]/90">
              <li>
                <Link href="/sessions" className="hover:text-[#E8C85A] transition-colors">
                  Tantra Sessions
                </Link>
              </li>
              <li>
                <Link href="/therapies" className="hover:text-[#E8C85A] transition-colors">
                  Spiritual Healing
                </Link>
              </li>
              <li>
                <Link href="/advisory" className="hover:text-[#E8C85A] transition-colors">
                  Couples Advisory
                </Link>
              </li>
              <li>
                <Link
                  href="/book-session"
                  className="hover:text-[#E8C85A] transition-colors text-[#FF856D] font-bold"
                >
                  Book Session →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-title text-lg font-bold mb-4 text-[#E8C85A]">Navigation</h4>
            <ul className="space-y-2 text-sm font-body text-[#F5ECE2]/90">
              <li>
                <Link href="/about" className="hover:text-[#E8C85A] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/resources" className="hover:text-[#E8C85A] transition-colors">
                  Resources &amp; Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#E8C85A] transition-colors">
                  Contact &amp; Support
                </Link>
              </li>
              <li>
                <Link href="/start-journey" className="hover:text-[#E8C85A] transition-colors">
                  Start Journey
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-title text-lg font-bold mb-4 text-[#E8C85A]">Legal &amp; Safety</h4>
            <ul className="space-y-2 text-sm font-body text-[#F5ECE2]/90">
              <li>
                <Link href="/privacy" className="hover:text-[#E8C85A] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#E8C85A] transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-[#E8C85A] transition-colors">
                  Medical Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM SECTION */}
        <div className="pt-8 border-t border-[#F5ECE2]/15 text-xs font-body text-[#F5ECE2]/70 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p>© {currentYear} A1 Tantra. All rights reserved.</p>
          <p>
            Disclaimer: All services are in-person spiritual consultations and non-clinical therapy. Not a substitute for medical or psychological care.
          </p>
        </div>
      </div>
    </footer>
  );
}
