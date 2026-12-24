import React from "react";
import { Check } from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import Reveal from "../components/Reveal";
import { skillGroups } from "../data/portfolioData";
import { buildSeoMeta } from "../data/seo";

export function meta() {
  return buildSeoMeta({
    title: "Skills & Tech Stack | Sohaib Mehmood",
    description:
      "Technical skills of Sohaib Mehmood: n8n, Make, FreeSWITCH, Deepgram, OpenRouter LLMs, React.js, Next.js, Laravel, PHP, MySQL, PostgreSQL, Supabase, and Docker.",
    path: "/skills",
  });
}

const Skills = () => {
  return (
    <section id="skills" className="w-full bg-[#FFFFFF] py-16 sm:py-20 lg:py-28">
      <div className="max-w-[1280px] mx-auto px-5 lg:px-20">
        <Reveal>
          <SectionHeader
            number="03"
            label="SKILLS"
            title="Tools I work with every day"
            subtitle="Practical stack across AI voice & workflow automation, modern frontend interfaces, and scalable backend databases."
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {skillGroups.map((group, idx) => (
            <Reveal key={group.title} delay={idx * 90}>
              <div className="card-surface card-hover rounded-[20px] p-5 sm:p-7 lg:p-8 h-full">
                <div className="flex items-center gap-3 pb-4 sm:pb-5 mb-4 sm:mb-6 border-b border-[#E4E9F2]">
                  <span
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ backgroundColor: group.dotColor }}
                  />
                  <h3 className="font-heading font-bold text-[18px] sm:text-[20px] text-[#0B1530]">
                    {group.title}
                  </h3>
                </div>

                {/* Mobile (<640px): small chips */}
                <div className="flex sm:hidden flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded-full bg-[#F1F4FA] text-[#0B1530] text-[13px] font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Desktop (>=640px): check-icon rows */}
                <ul className="hidden sm:block space-y-3.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[15px] text-[#0B1530]"
                    >
                      <span className="w-5 h-5 rounded-full bg-[#F1F4FA] text-[#1F4FE0] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5 stroke-[2.6]" />
                      </span>
                      <span className="text-[#5B6478] leading-snug">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
