import React from "react";
import { Check, GraduationCap } from "lucide-react";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { educationList, experienceList } from "../data/portfolioData";

export default function Experience() {
  return (
    <section
      id="experience"
      className="w-full bg-[#F5F7FC] py-16 sm:py-20 lg:py-28 border-y border-[#E4E9F2]"
    >
      <div className="max-w-[1280px] mx-auto px-5 lg:px-20">
        <Reveal>
          <SectionHeader
            number="02"
            label="EXPERIENCE"
            title="Where I've worked"
            subtitle="Shipping automation pipelines, CRM integrations, and production web applications across agency and product teams."
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Timeline (Left 7 cols) */}
          <div className="lg:col-span-7 relative pl-7 sm:pl-9">
            {/* 2px Vertical Timeline Line */}
            <div
              aria-hidden="true"
              className="absolute left-[9px] top-3 bottom-3 w-[2px] bg-[#E4E9F2]"
            />

            <div className="space-y-6 sm:space-y-8">
              {experienceList.map((item, idx) => (
                <Reveal key={item.company} delay={idx * 100}>
                  <div className="relative">
                    {/* Timeline Dot */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-7 sm:-left-9 top-2.5 w-5 h-5 rounded-full border-4 border-[#F5F7FC] ${
                        item.current
                          ? "bg-[#E5303F] pulse-red-dot"
                          : "bg-[#1F4FE0]"
                      }`}
                    />

                    <div className="card-surface card-hover rounded-[20px] p-5 sm:p-7">
                      {/* Mobile: tag pill ABOVE role; Desktop: side-by-side */}
                      <div className="flex flex-col-reverse sm:flex-row sm:items-start sm:justify-between gap-2.5 sm:gap-3 mb-4">
                        <div>
                          <h3 className="font-heading font-bold text-[18px] sm:text-[20px] text-[#0B1530] leading-snug">
                            {item.role}
                          </h3>
                          <p className="text-[14.5px] sm:text-[15px] font-medium text-[#1F4FE0] mt-1">
                            {item.company}
                          </p>
                        </div>

                        <span
                          className={`w-fit px-3 py-1 rounded-full text-[12px] font-semibold ${
                            item.current
                              ? "bg-[#FFF1F2] text-[#E5303F] border border-[#FBD0D5]"
                              : "bg-[#F1F4FA] text-[#5B6478]"
                          }`}
                        >
                          {item.period}
                        </span>
                      </div>

                      <ul className="space-y-2.5">
                        {item.bullets.map((bullet, bIdx) => (
                          <li
                            key={bIdx}
                            className="flex items-start gap-2.5 text-[14.5px] leading-[1.6] text-[#5B6478]"
                          >
                            <span className="w-5 h-5 rounded-full bg-[#1F4FE0]/10 text-[#1F4FE0] flex items-center justify-center shrink-0 mt-0.5">
                              <Check className="w-3 h-3 stroke-[2.8]" />
                            </span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Education Card (Right 5 cols / Below on mobile) */}
          <div className="lg:col-span-5">
            <Reveal delay={140}>
              <div className="card-surface rounded-[20px] p-6 sm:p-8">
                <div className="flex items-center gap-3 pb-5 mb-5 border-b border-[#E4E9F2]">
                  <span className="w-10 h-10 rounded-xl bg-[#0B2A7A]/10 text-[#0B2A7A] flex items-center justify-center">
                    <GraduationCap className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-heading font-bold text-[19px] sm:text-[20px] text-[#0B1530]">
                      Education
                    </h3>
                    <p className="text-[13px] text-[#5B6478]">
                      Academic foundation
                    </p>
                  </div>
                </div>

                <div className="divide-y divide-[#E4E9F2]">
                  {educationList.map((edu) => (
                    <div
                      key={edu.degree}
                      className="py-4 first:pt-0 last:pb-0"
                    >
                      <p className="font-heading font-semibold text-[13px] text-[#E5303F] tracking-wide mb-1">
                        {edu.year}
                      </p>
                      <h4 className="font-heading font-bold text-[15.5px] sm:text-[16px] text-[#0B1530] leading-snug">
                        {edu.degree}
                      </h4>
                      <p className="text-[14px] text-[#5B6478] mt-1">
                        {edu.school}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
