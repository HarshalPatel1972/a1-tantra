"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";
import { trackBooking, trackWhatsApp, trackPhoneCall } from "@/lib/gtag";

const emptySubscribe = () => () => {};

function subscribeModalOpen(callback: () => void) {
  if (typeof document === "undefined") return () => {};
  const observer = new MutationObserver(callback);
  observer.observe(document.body, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getModalOpenSnapshot() {
  if (typeof document === "undefined") return false;
  return document.body.classList.contains("modal-open");
}

export default function MobileStickyBook() {
  const pathname = usePathname();
  const router = useRouter();
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const isModalOpen = useSyncExternalStore(
    subscribeModalOpen,
    getModalOpenSnapshot,
    () => false
  );
  const [hasScrolledPastHero, setHasScrolledPastHero] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolledPastHero(window.scrollY > 360);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isMounted) {
    return null;
  }

  if (
    pathname === "/contact" ||
    pathname === "/auth/login" ||
    pathname === "/auth/signup" ||
    pathname === "/book-session"
  ) {
    return null;
  }

  const handleBookCallClick = () => {
    trackBooking();
    router.push("/book-session");
  };

  const showBar = hasScrolledPastHero && !isModalOpen;

  return (
    <div
      className={`md:hidden fixed bottom-0 left-0 right-0 z-[100] px-4 py-3 safe-area-pb transition-[transform,opacity] duration-300 ease-out transform ${
        showBar
          ? "translate-y-0 opacity-100"
          : "translate-y-full opacity-0 pointer-events-none"
      }`}
      style={{
        backgroundColor: "#1c1614",
        borderTop: "1px solid rgba(212, 175, 55, 0.25)",
        boxShadow: "0 -10px 40px rgba(0,0,0,0.6)",
      }}
    >
      <div className="grid grid-cols-3 gap-2.5 w-full">
        <a
          href="tel:+919217821866"
          onClick={() => trackPhoneCall()}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl transition-transform active:scale-95 text-center border border-white/10"
          style={{ backgroundColor: "rgba(255, 255, 255, 0.05)" }}
        >
          <span className="text-lg mb-0.5">📞</span>
          <span className="text-[9px] uppercase font-black tracking-widest text-[#F8F5F2]">
            Call
          </span>
        </a>

        <a
          href="https://wa.me/919217821866"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsApp()}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl transition-transform active:scale-95 text-center border border-[#25D366]/20"
          style={{ backgroundColor: "rgba(37, 211, 102, 0.15)" }}
        >
          <span className="text-lg mb-0.5">💬</span>
          <span className="text-[9px] uppercase font-black tracking-widest text-[#25D366]">
            WhatsApp
          </span>
        </a>

        <button
          type="button"
          onClick={handleBookCallClick}
          className="col-span-1 flex flex-col items-center justify-center py-2 px-1 rounded-xl transition-transform active:scale-95 text-center font-black uppercase tracking-widest text-[9px] shadow-lg cursor-pointer"
          style={{
            backgroundColor: "#E44426",
            color: "#FFFFFF",
            boxShadow: "0 4px 14px 0 rgba(228, 68, 38, 0.3)",
          }}
        >
          <span className="text-lg mb-0.5">📅</span>
          <span className="text-[9px] uppercase font-black tracking-widest text-white">
            Request Session
          </span>
        </button>
      </div>
    </div>
  );
}
