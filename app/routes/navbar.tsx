import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/#contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY < 80) {
        setVisible(true);
      } else if (currentY > lastScrollY.current + 6) {
        setVisible(false);
      } else if (currentY < lastScrollY.current - 6) {
        setVisible(true);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 h-[62px] sm:h-[76px] w-full bg-white/86 backdrop-blur-md border-b border-[#E4E9F2] transition-transform duration-300 ease-out ${
          visible || open ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="max-w-[1280px] mx-auto h-full px-5 lg:px-20 flex items-center justify-between">
          {/* Brand */}
          <a href="/#home" className="flex items-center gap-2.5 sm:gap-3 group">
            <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#1F4FE0] to-[#E5303F] text-white font-heading font-extrabold text-[14px] sm:text-[15px] tracking-tight flex items-center justify-center shadow-sm">
              SM
            </span>
            <span className="font-heading font-bold text-[16px] sm:text-[17px] text-[#0B1530] tracking-[-0.02em]">
              Sohaib Mehmood
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="nav-desktop items-center gap-8">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-[15px] font-medium text-[#5B6478] hover:text-[#E5303F] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right CTA */}
          <div className="nav-desktop items-center">
            <a
              href="/#contact"
              className="btn-lift press-scale inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0B1530] hover:bg-[#1F4FE0] text-white text-[14px] font-medium"
            >
              <span>Hire me</span>
              <ArrowUpRight className="w-4 h-4 btn-arrow" />
            </a>
          </div>

          {/* Mobile 42px Round Hamburger */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open navigation menu"
            className="nav-mobile press-scale w-[42px] h-[42px] rounded-full border border-[#E4E9F2] bg-white items-center justify-center text-[#0B1530] hover:bg-[#F5F7FC] transition-colors cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Full-Screen Mobile Sheet */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-[60] bg-white flex flex-col justify-between px-5 pt-3.5 pb-8"
        >
          {/* Sheet Top Bar */}
          <div className="flex items-center justify-between h-[50px]">
            <a
              href="/#home"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5"
            >
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#1F4FE0] to-[#E5303F] text-white font-heading font-extrabold text-[14px] flex items-center justify-center">
                SM
              </span>
              <span className="font-heading font-bold text-[16px] text-[#0B1530]">
                Sohaib Mehmood
              </span>
            </a>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close navigation menu"
              className="press-scale w-[42px] h-[42px] rounded-full border border-[#E4E9F2] flex items-center justify-center text-[#0B1530] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Sheet Links */}
          <nav className="flex flex-col gap-5 my-auto">
            {navLinks.map((item, idx) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 font-heading font-bold text-[28px] text-[#0B1530] hover:text-[#E5303F] transition-colors"
              >
                <span className="text-[13px] font-semibold text-[#E5303F] tracking-widest">
                  0{idx + 1}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          {/* Sheet CTA */}
          <div>
            <a
              href="/#contact"
              onClick={() => setOpen(false)}
              className="press-scale w-full h-[54px] rounded-full bg-[#0B1530] text-white font-heading font-semibold text-[16px] flex items-center justify-center gap-2"
            >
              <span>Hire me</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
