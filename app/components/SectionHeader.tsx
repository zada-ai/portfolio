import React from "react";

interface SectionHeaderProps {
  number: string;
  label: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export default function SectionHeader({
  number,
  label,
  title,
  subtitle,
  action,
}: SectionHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-9 sm:mb-12">
      <div className="max-w-2xl">
        <div className="flex items-center gap-3 mb-3.5 text-[13px] font-semibold tracking-[0.14em] uppercase font-heading">
          <span className="text-[#5B6478]">{number}</span>
          <span className="w-7 h-[1.5px] bg-[#CBD5E1] inline-block" />
          <span className="text-[#E5303F]">{label}</span>
        </div>

        <h2 className="font-heading font-bold text-[30px] sm:text-[36px] lg:text-[44px] leading-[1.12] tracking-[-0.03em] text-[#0B1530]">
          {title}
        </h2>

        {subtitle && (
          <p className="mt-3.5 text-[15.5px] sm:text-[16px] lg:text-[17px] leading-relaxed text-[#5B6478]">
            {subtitle}
          </p>
        )}
      </div>

      {action && <div className="hidden sm:block shrink-0">{action}</div>}
    </div>
  );
}
