import { Github, Linkedin, Mail } from "lucide-react";

const footerLinks = [
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/#contact" },
];

const Footer = () => {
  return (
    <footer className="w-full bg-[#FFFFFF] border-t border-[#E4E9F2] pt-8 pb-[110px] sm:py-8">
      <div className="max-w-[1280px] mx-auto px-5 lg:px-20 flex flex-col-reverse lg:flex-row items-center justify-between gap-5 lg:gap-6">
        {/* Name & Copyright (below social icons on mobile) */}
        <div className="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-4 text-center sm:text-left">
          <a
            href="/#home"
            className="font-heading font-bold text-[16px] text-[#0B1530]"
          >
            Sohaib Mehmood
          </a>
          <span className="hidden sm:inline text-[#CBD5E1]">|</span>
          <p className="text-[13.5px] sm:text-[14px] text-[#5B6478]">
            © 2026 · Rawalpindi, Pakistan
          </p>
        </div>

        {/* Center Links (hidden on tiny mobile to keep centered footer clean, visible sm+) */}
        <nav className="hidden sm:flex flex-wrap items-center justify-center gap-6">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[14px] font-medium text-[#5B6478] hover:text-[#E5303F] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Round Social Icons (top on mobile, right on desktop) */}
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/zada-ai"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="btn-lift press-scale w-10 h-10 rounded-full border border-[#E4E9F2] bg-[#F5F7FC] hover:bg-[#0B1530] hover:border-[#0B1530] hover:text-white text-[#0B1530] flex items-center justify-center"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/sohaib-mehmood-5746b3379"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="btn-lift press-scale w-10 h-10 rounded-full border border-[#E4E9F2] bg-[#F5F7FC] hover:bg-[#1F4FE0] hover:border-[#1F4FE0] hover:text-white text-[#0B1530] flex items-center justify-center"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="mailto:sohaibmehmood0067@gmail.com"
            aria-label="Email"
            className="btn-lift press-scale w-10 h-10 rounded-full border border-[#E4E9F2] bg-[#F5F7FC] hover:bg-[#E5303F] hover:border-[#E5303F] hover:text-white text-[#0B1530] flex items-center justify-center"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
