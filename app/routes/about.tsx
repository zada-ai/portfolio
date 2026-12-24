import React from "react";
import { PhoneCall, Workflow, Code2 } from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import Reveal from "../components/Reveal";
import { buildSeoMeta } from "../data/seo";

export function meta() {
  return buildSeoMeta({
    title: "About Sohaib Mehmood | AI Automation & Full Stack Developer",
    description:
      "Learn about Sohaib Mehmood — AI Automation & Full Stack Developer in Rawalpindi building AI voice agents, n8n/Make workflows, and React, Next.js & Laravel web apps.",
    path: "/about",
  });
}

const services = [
  {
    title: "AI voice agents",
    description:
      "Self-hosted AI phone agents built with FreeSWITCH, Deepgram STT, Sarvam voice synthesis, and OpenRouter LLMs for natural automated calls.",
    icon: PhoneCall,
    tileBg: "bg-[#1F4FE0]/10",
    iconColor: "text-[#1F4FE0]",
  },
  {
    title: "Workflow automation",
    description:
      "End-to-end n8n and Make pipelines connecting CRMs, webhooks, third-party REST APIs, and chatbots to eliminate manual work.",
    icon: Workflow,
    tileBg: "bg-[#E5303F]/10",
    iconColor: "text-[#E5303F]",
  },
  {
    title: "Full-stack web apps",
    description:
      "Production SaaS dashboards, CRMs, POS platforms, and e-commerce stores crafted with React.js, Next.js, Tailwind CSS, PHP, and Laravel.",
    icon: Code2,
    tileBg: "bg-[#0B2A7A]/10",
    iconColor: "text-[#0B2A7A]",
  },
];

const About = () => {
  return (
    <section id="about" className="w-full bg-[#FFFFFF] py-16 sm:py-20 lg:py-28">
      <div className="max-w-[1280px] mx-auto px-5 lg:px-20">
        <Reveal>
          <SectionHeader
            number="01"
            label="WHAT I DO"
            title="Less manual work. More tools that just run."
            subtitle="I'm Sohaib Mehmood, an AI Automation & Full Stack Developer based in Rawalpindi, Pakistan. I focus on removing manual work, writing clean code, and shipping internal tools and web apps that teams actually use."
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {services.map((service, idx) => (
            <Reveal key={service.title} delay={idx * 90}>
              <div className="card-surface card-hover press-scale rounded-[20px] p-5 sm:p-7 lg:p-8 h-full flex flex-row sm:flex-col items-start gap-4 sm:gap-0">
                <div
                  className={`w-12 h-12 sm:w-13 sm:h-13 rounded-2xl ${service.tileBg} ${service.iconColor} flex items-center justify-center shrink-0 sm:mb-6`}
                >
                  <service.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>

                <div className="min-w-0">
                  <h3 className="font-heading font-bold text-[18px] sm:text-[21px] text-[#0B1530] mb-1.5 sm:mb-3">
                    {service.title}
                  </h3>

                  <p className="text-[14.5px] sm:text-[15px] leading-[1.6] sm:leading-[1.7] text-[#5B6478]">
                    {service.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
