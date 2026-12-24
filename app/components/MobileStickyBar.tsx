import React, { useEffect, useState } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";

export default function MobileStickyBar() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const contactEl = document.getElementById("contact");
    if (!contactEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHidden(entry.isIntersecting);
      },
      { threshold: 0.12 }
    );

    observer.observe(contactEl);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`sm:hidden fixed bottom-0 left-0 right-0 z-40 px-4 pt-3 bg-gradient-to-t from-white via-white/95 to-transparent transition-all duration-300 ${
        hidden
          ? "translate-y-full opacity-0 pointer-events-none"
          : "translate-y-0 opacity-100"
      }`}
      style={{
        paddingBottom: "calc(18px + env(safe-area-inset-bottom, 0px))",
      }}
    >
      <div className="flex items-center gap-3">
        <a
          href="/#contact"
          className="press-scale flex-1 h-[54px] rounded-full bg-[#0B1530] text-white font-heading font-semibold text-[15px] flex items-center justify-center gap-2 shadow-[0_10px_28px_rgba(11,21,48,0.22)]"
        >
          <span>Hire me</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>

        <a
          href="https://wa.me/923245032005"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="press-scale w-[54px] h-[54px] rounded-full bg-[#E5303F] text-white flex items-center justify-center shrink-0 shadow-[0_10px_28px_rgba(229,48,63,0.32)]"
        >
          <MessageCircle className="w-6 h-6" />
        </a>
      </div>
    </div>
  );
}
