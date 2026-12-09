"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState, useMemo, useRef } from "react";
import { usePathname } from "next/navigation";
import { useTheme } from "@/contexts/ThemeContext";
import { searchIndex } from "@/data/search-index";
import { trackPhoneCall, trackWhatsApp } from "@/lib/gtag";

const LANDING_ROUTES = [
  "/kriya-tantra",
  "/carya-tantra",
  "/yoga-tantra",
  "/anuttarayoga-tantra",
];

const SearchIcon = ({ className = "w-5 h-5" }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
    />
  </svg>
);

const HamburgerIcon = ({ className = "w-6 h-6" }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M4 6h16M4 12h16M4 18h16"
    />
  </svg>
);

const CloseIcon = ({ className = "w-6 h-6" }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M6 18L18 6M6 6l12 12"
    />
  </svg>
);

const ChevronDownIcon = ({ className = "w-4 h-4" }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M19 9l-7 7-7-7"
    />
  </svg>
);

const SunIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
    <circle cx="12" cy="12" r="5" />
    <path strokeLinecap="round" d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
  </svg>
);

const MoonIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
  </svg>
);

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchHovered, setIsSearchHovered] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isExploreOpen, setIsExploreOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const exploreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsExploreOpen(false);
        setIsOpen(false);
        setIsSearchFocused(false);
        setIsSearchHovered(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const searchResults = useMemo(() => {
    if (searchQuery.trim().length > 1) {
      return searchIndex
        .filter(
          (item) =>
            item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.description.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 5);
    }
    return [];
  }, [searchQuery]);

  const isLandingPage = LANDING_ROUTES.includes(pathname);

  if (isLandingPage) {
    return (
      <nav className="fixed top-0 w-full z-50 transition-colors duration-300 ease-out bg-cream/80 backdrop-blur-md border-b border-deep-brown/10 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            <Link
              href="/"
              className="font-bold tracking-tight text-brand-blue select-none flex items-center gap-2 text-[20px] sm:text-[24px]"
              style={{
                fontFamily: '"Vegawanty", sans-serif',
                letterSpacing: "0.02em",
                fontWeight: "700",
              }}
            >
              <Image
                src="/images/logo-main.webp"
                alt="A1 Tantra Logo"
                width={40}
                height={40}
                priority
                className="shrink-0 object-contain w-8 h-8 sm:w-10 sm:h-10"
              />
              <span>A1 TANTRA</span>
            </Link>

            <div className="flex items-center gap-4">
              <a
                href="tel:+919217821866"
                onClick={() => trackPhoneCall()}
                className="hidden sm:inline-flex items-center gap-2 text-deep-brown font-nav text-xs font-bold uppercase tracking-wider border border-deep-brown/20 rounded-xl px-4 py-2 hover:bg-deep-brown hover:text-cream transition-colors cursor-pointer"
              >
                📞 Call Now
              </a>
              <a
                href="https://wa.me/919217821866"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsApp()}
                className="inline-flex items-center gap-2 bg-[#25D366] text-white font-nav text-xs font-bold uppercase tracking-wider rounded-xl px-4 py-2 hover:bg-emerald-600 transition-colors shadow-md cursor-pointer"
              >
                💬 WhatsApp
              </a>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  const handleSmoothScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#")) {
      const element = document.querySelector(href);
      if (element) {
        e.preventDefault();
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const navLinks = [
    { label: "SESSIONS", href: "/sessions" },
    { label: "HEALING", href: "/therapies" },
    { label: "ADVISORY", href: "/advisory" },
    { label: "TANTRA PATHS", href: "/#tantra-paths" },
    { label: "REVIEWS", href: "/#reviews" },
  ];

  return (
    <nav
      className={`
        fixed top-0 w-full z-50 transition-colors duration-300 ease-out
        ${
          scrolled || isOpen
            ? "bg-stone-100/85 backdrop-blur-md border-b border-deep-brown/10 shadow-lg"
            : "bg-cream/80 backdrop-blur-md border-transparent"
        }
      `}
    >
      {/* DESKTOP NAVBAR */}
      <div className="hidden md:flex relative w-full h-[84px] xl:h-[92px] items-center px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
        <Link
          href="/"
          className={`
            font-bold tracking-tight text-brand-blue select-none shrink-0 flex items-center pt-1 gap-2 md:gap-2.5 lg:gap-3 xl:gap-3.5
            transition-all duration-300 ease-out leading-none
            ${
              scrolled
                ? "text-[24px] md:text-[28px] lg:text-[32px] xl:text-[36px]"
                : "text-[30px] md:text-[36px] lg:text-[44px] xl:text-[50px]"
            }
          `}
          style={{
            fontFamily: '"Vegawanty", sans-serif',
            letterSpacing: "0.02em",
            fontWeight: "700",
          }}
        >
          <Image
            src="/images/logo-main.webp"
            alt="A1 Tantra Logo"
            width={80}
            height={80}
            priority
            className={`shrink-0 object-contain transition-all duration-300 ${
              scrolled
                ? "w-9 md:w-10 lg:w-11 xl:w-12 h-9 md:h-10 lg:h-11 xl:h-12"
                : "w-10 md:w-12 lg:w-14 xl:w-16 h-10 md:h-12 lg:h-14 xl:h-16"
            }`}
          />
          <span>A1 TANTRA</span>
        </Link>

        {/* RIGHT SIDE - NAVIGATION */}
        <div className="flex gap-[15px] lg:gap-[25px] xl:gap-[35px] items-center justify-end flex-1">
          <Link
            href="/about"
            className="font-nav text-[12px] lg:text-[14px] xl:text-[15px] font-semibold uppercase tracking-widest text-deep-brown hover:text-accent-red transition-colors duration-200 whitespace-nowrap"
          >
            ABOUT
          </Link>

          {/* EXPLORE DROPDOWN */}
          <div
            ref={exploreRef}
            className="relative py-4"
            onMouseEnter={() => setIsExploreOpen(true)}
            onMouseLeave={() => setIsExploreOpen(false)}
            onBlur={(e) => {
              if (!exploreRef.current?.contains(e.relatedTarget as Node)) {
                setIsExploreOpen(false);
              }
            }}
          >
            <button
              type="button"
              aria-expanded={isExploreOpen}
              aria-haspopup="true"
              onClick={() => setIsExploreOpen((prev) => !prev)}
              className="flex items-center gap-1 font-nav text-[12px] lg:text-[14px] xl:text-[15px] font-bold uppercase tracking-widest text-deep-brown hover:text-accent-red transition-colors duration-200 whitespace-nowrap cursor-pointer"
            >
              EXPLORE{" "}
              <ChevronDownIcon
                className={`w-4 h-4 transition-transform duration-300 ${
                  isExploreOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`absolute top-[85%] left-1/2 -translate-x-1/2 w-56 bg-white border border-deep-brown/10 shadow-xl rounded-md overflow-hidden transition-[opacity,transform] duration-200 transform origin-top ${
                isExploreOpen
                  ? "opacity-100 scale-100 translate-y-0"
                  : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
              }`}
            >
              <div className="flex flex-col py-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      handleSmoothScroll(e, link.href);
                      setIsExploreOpen(false);
                    }}
                    className="px-6 py-3 font-nav text-[12px] font-semibold uppercase tracking-widest text-deep-brown hover:bg-stone-200 transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* EXPANDING SEARCH BAR */}
          <div
            className={`relative flex items-center h-10 transition-[width,background-color] duration-300 ease-out px-3 rounded-md overflow-hidden ${
              isSearchHovered || isSearchFocused || searchQuery
                ? "w-48 lg:w-64 bg-stone-200"
                : "w-10 bg-transparent"
            }`}
            onMouseEnter={() => setIsSearchHovered(true)}
            onMouseLeave={() => setIsSearchHovered(false)}
          >
            <SearchIcon
              className={`shrink-0 w-[18px] lg:w-[22px] h-[18px] lg:h-[22px] transition-colors duration-200 ${
                isSearchHovered || isSearchFocused || searchQuery
                  ? "text-deep-brown"
                  : "text-deep-brown hover:text-accent-red cursor-pointer"
              }`}
            />
            <input
              type="text"
              aria-label="Search site"
              placeholder="Search..."
              value={searchQuery}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`ml-2 bg-transparent border-none outline-none text-sm font-nav font-medium text-deep-brown placeholder-deep-brown/50 w-full transition-opacity duration-200 ${
                isSearchHovered || isSearchFocused || searchQuery
                  ? "opacity-100"
                  : "opacity-0"
              }`}
            />
          </div>

          {/* SEARCH RESULTS DROPDOWN */}
          {(isSearchHovered || isSearchFocused || searchQuery) &&
            searchResults.length > 0 && (
              <div className="absolute top-[85%] right-64 w-80 bg-white border border-deep-brown/10 shadow-2xl rounded-md overflow-hidden z-50">
                <div className="flex flex-col max-h-96 overflow-y-auto">
                  {searchResults.map((result, idx) => (
                    <Link
                      key={idx}
                      href={result.url}
                      onClick={() => {
                        setSearchQuery("");
                        setIsSearchHovered(false);
                      }}
                      className="p-4 hover:bg-stone-100 transition-colors border-b border-stone-100 last:border-none group"
                    >
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-nav font-bold text-sm text-deep-brown group-hover:text-accent-red">
                          {result.title}
                        </h4>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-brand-blue bg-blue-50 px-2 py-0.5 rounded">
                          {result.category}
                        </span>
                      </div>
                      <p className="text-xs text-deep-brown/60 line-clamp-2">
                        {result.description}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

          <div className="flex items-center gap-4 lg:gap-5">
            {/* Eye Comfort Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              className="relative w-10 h-10 flex items-center justify-center rounded-full text-deep-brown hover:text-accent-red transition-colors duration-200 hover:bg-deep-brown/5 cursor-pointer"
              aria-label={isDark ? "Switch to light mode" : "Switch to eye comfort mode"}
              title={isDark ? "Light Mode" : "Eye Comfort Mode"}
            >
              <span className={`absolute transition-[opacity,transform] duration-300 ${isDark ? "opacity-0 rotate-90 scale-0" : "opacity-100 rotate-0 scale-100"}`}>
                <MoonIcon className="w-[18px] lg:w-[20px] h-[18px] lg:h-[20px]" />
              </span>
              <span className={`absolute transition-[opacity,transform] duration-300 ${isDark ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-0"}`}>
                <SunIcon className="w-[18px] lg:w-[20px] h-[18px] lg:h-[20px]" />
              </span>
            </button>

            <Link
              href="/contact"
              className="font-nav text-[12px] lg:text-[14px] xl:text-[15px] font-semibold uppercase tracking-widest text-deep-brown hover:text-accent-red transition-colors duration-200 whitespace-nowrap"
            >
              Contact
            </Link>

            <Link
              href="/book-session"
              className="font-nav text-[12px] lg:text-[14px] xl:text-[15px] font-black uppercase tracking-[0.15em] px-7 py-3.5 text-white rounded-xl relative overflow-hidden group whitespace-nowrap transition-transform duration-200 active:scale-95 shadow-xl border-2 border-[#1e3a8a] flex items-center justify-center"
              style={{ backgroundColor: "#1D4ED8" }}
            >
              <span className="absolute inset-0 bg-black/20 translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-500 pointer-events-none" />
              <span className="relative z-10">REQUEST THERAPY SESSION</span>
            </Link>
          </div>
        </div>
      </div>

      {/* MOBILE NAVBAR */}
      <div className="md:hidden flex relative w-full px-5 py-3 items-center justify-between">
        <Link
          href="/"
          className="font-black text-2xl sm:text-3xl text-brand-blue flex items-center pt-1 gap-2 leading-none"
          style={{
            fontFamily: '"Vegawanty", sans-serif',
            fontWeight: "900",
          }}
        >
          <Image
            src="/images/logo-main.webp"
            alt="A1 Tantra Logo"
            width={40}
            height={40}
            priority
            className="shrink-0 object-contain"
          />
          <span className="tracking-tighter uppercase">A1 TANTRA</span>
        </Link>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="relative w-8 h-8 flex items-center justify-center rounded-full text-deep-brown dark:text-cream hover:text-accent-red transition-colors duration-200 cursor-pointer"
            aria-label={isDark ? "Switch to light mode" : "Switch to eye comfort mode"}
          >
            <span className={`absolute transition-[opacity,transform] duration-300 ${isDark ? "opacity-0 rotate-90 scale-0" : "opacity-100 rotate-0 scale-100"}`}>
              <MoonIcon className="w-[18px] h-[18px]" />
            </span>
            <span className={`absolute transition-[opacity,transform] duration-300 ${isDark ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-0"}`}>
              <SunIcon className="w-[18px] h-[18px]" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setIsSearchHovered(!isSearchHovered)}
            className="text-deep-brown dark:text-cream hover:text-accent-red transition-colors p-1 cursor-pointer"
            aria-label="Search"
          >
            <SearchIcon className="w-5 h-5" />
          </button>

          <button
            type="button"
            className="text-deep-brown dark:text-cream hover:text-accent-red transition-colors p-1 cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <CloseIcon className="w-6 h-6" />
            ) : (
              <HamburgerIcon className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* MOBILE SEARCH BAR - TOGGLE */}
      {isSearchHovered && (
        <div className="md:hidden px-5 pb-3">
          <div className="relative flex items-center bg-stone-200 rounded-md px-3 h-10 w-full">
            <SearchIcon className="w-4 h-4 text-deep-brown" />
            <input
              type="text"
              autoFocus
              aria-label="Search site"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="ml-2 bg-transparent border-none outline-none text-sm font-nav font-medium text-deep-brown placeholder-deep-brown/50 w-full"
            />
          </div>

          {searchResults.length > 0 && (
            <div className="mt-2 bg-stone-100 rounded-md overflow-hidden border border-deep-brown/5 shadow-lg">
              {searchResults.map((result, idx) => (
                <Link
                  key={idx}
                  href={result.url}
                  onClick={() => {
                    setSearchQuery("");
                    setIsSearchHovered(false);
                  }}
                  className="block p-4 border-b border-deep-brown/5 last:border-none"
                >
                  <div className="flex justify-between items-center mb-1">
                    <h4 className="font-nav font-bold text-sm text-deep-brown">
                      {result.title}
                    </h4>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-brand-blue">
                      {result.category}
                    </span>
                  </div>
                  <p className="text-xs text-deep-brown/60 line-clamp-1">
                    {result.description}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}

      {/* MOBILE DROPDOWN MENU */}
      <div
        className={`md:hidden grid transition-[grid-template-rows,opacity] duration-300 ease-out bg-cream/95 backdrop-blur-lg border-t border-deep-brown/10 ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 pointer-events-none"
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-6 py-6 space-y-1">
            <Link
              href="/about"
              className="block font-nav text-lg font-semibold uppercase tracking-[0.2em] text-deep-brown hover:text-accent-red py-3 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              ABOUT
            </Link>

            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  handleSmoothScroll(e, link.href);
                  setIsOpen(false);
                }}
                className="block font-nav text-lg font-semibold uppercase tracking-[0.2em] text-deep-brown hover:text-accent-red py-3 transition-colors"
              >
                {link.label}
              </Link>
            ))}

            <div className="pt-6 mt-6 border-t border-deep-brown/10 space-y-4">
              <Link
                href="/contact"
                className="block font-nav text-lg font-semibold uppercase tracking-[0.2em] text-deep-brown hover:text-accent-red py-2 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Contact
              </Link>
              <Link
                href="/book-session"
                className="block w-full text-center py-4 bg-brand-blue text-white font-bold uppercase tracking-[0.15em] rounded-md relative overflow-hidden group active:scale-[0.98] transition-transform"
                style={{ backgroundColor: "var(--color-brand-blue, #1D4ED8)" }}
                onClick={() => setIsOpen(false)}
              >
                <span className="absolute inset-0 bg-black translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] pointer-events-none" />
                <span className="relative z-10">REQUEST THERAPY SESSION</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
