import type { Route } from "./+types/home";
import React from "react";
import { ArrowRight, PhoneCall, Workflow } from "lucide-react";
import About from "./about";
import Experience from "../components/Experience";
import Skills from "./skills";
import Projects from "./projects";
import Testimonials from "./testimonials";
import Contact from "./contact";
import MobileStickyBar from "../components/MobileStickyBar";
import {
  experienceList,
  marqueeTech,
  projectsData,
} from "../data/portfolioData";
import { buildSeoMeta } from "../data/seo";

export function meta({}: Route.MetaArgs) {
  return buildSeoMeta({
    title: "Sohaib Mehmood — AI Automation & Full Stack Developer",
    description:
      "Portfolio of Sohaib Mehmood, AI Automation & Full Stack Developer in Pakistan building AI voice calling agents (FreeSWITCH, Deepgram, LLMs), n8n & Make workflows, and React, Next.js & Laravel web apps.",
    path: "/",
  });
}

export default function Home() {
  const totalProjects = projectsData.length;
  const totalCompanies = experienceList.length;
  const liveInProduction = projectsData.filter((p) => p.isLive).length;

  return (
    <main className="bg-[#FFFFFF] text-[#0B1530]">
      {/* 2) HERO */}
      <section
        id="home"
        className="relative overflow-hidden bg-[#FFFFFF] pt-7 pb-12 sm:pt-12 sm:pb-16 lg:pt-20 lg:pb-24"
      >
        {/* Animated Background Blobs */}
        <div
          aria-hidden="true"
          className="blob-a pointer-events-none absolute -top-28 -left-24 w-[320px] h-[320px] lg:w-[480px] lg:h-[480px] rounded-full bg-[#1F4FE0]/12 blur-[100px]"
        />
        <div
          aria-hidden="true"
          className="blob-b pointer-events-none absolute top-24 -right-24 w-[280px] h-[280px] lg:w-[440px] lg:h-[440px] rounded-full bg-[#E5303F]/10 blur-[100px]"
        />

        <div className="relative max-w-[1280px] mx-auto px-5 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] items-center gap-8 sm:gap-12 lg:gap-16">
            {/* Left Column */}
            <div>
              {/* Status Pill */}
              <div className="hero-enter hero-delay-0 inline-flex items-center gap-2.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#FFF1F2] border border-[#FBD0D5] text-[#B91C2B] text-[12.5px] sm:text-[13px] font-medium mb-5 sm:mb-7">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E5303F] pulse-red-dot shrink-0" />
                <span>Available for freelance &amp; remote work</span>
              </div>

              {/* H1 */}
              <h1 className="hero-enter hero-delay-1 font-heading font-extrabold text-[38px] leading-[1.08] tracking-[-0.04em] sm:text-[52px] sm:tracking-[-0.03em] lg:text-[66px] lg:leading-[1.06] text-[#0B1530] mb-4 sm:mb-6">
                I build <span className="gradient-shimmer">AI agents</span>{" "}
                automations and web apps teams actually use.
              </h1>

              {/* Intro */}
              <p className="hero-enter hero-delay-2 text-[15.5px] sm:text-[17px] lg:text-[19px] leading-[1.6] lg:leading-[1.65] text-[#5B6478] max-w-xl mb-6 sm:mb-8">
                <span className="sm:hidden">
                  n8n &amp; Make pipelines, self-hosted AI voice agents, and
                  production apps in React, Next.js &amp; Laravel.
                </span>
                <span className="hidden sm:inline">
                  AI Automation &amp; Full Stack Developer building n8n &amp;
                  Make pipelines, self-hosted AI voice calling agents, REST API
                  integrations, and production platforms in React, Next.js, and
                  Laravel.
                </span>
              </p>

              {/* CTA Buttons — one row on mobile (flex 1.2 + flex 1, 52px) */}
              <div className="hero-enter hero-delay-3 flex items-center gap-3 sm:gap-4 mb-2 lg:mb-10">
                <a
                  href="#contact"
                  className="btn-lift press-scale flex-[1.2] sm:flex-none h-[52px] sm:h-auto inline-flex items-center justify-center gap-2 px-5 sm:px-7 sm:py-3.5 rounded-full bg-[#1F4FE0] hover:bg-[#0B2A7A] text-white font-medium text-[14.5px] sm:text-[15px] shadow-[0_10px_28px_rgba(31,79,224,0.32)] whitespace-nowrap"
                >
                  <span>Start a project</span>
                  <ArrowRight className="w-4 h-4 btn-arrow shrink-0" />
                </a>

                <a
                  href="#projects"
                  className="btn-lift press-scale flex-1 sm:flex-none h-[52px] sm:h-auto inline-flex items-center justify-center gap-2 px-4 sm:px-7 sm:py-3.5 rounded-full bg-white border border-[#E4E9F2] hover:border-[#0B1530] text-[#0B1530] font-medium text-[14.5px] sm:text-[15px] whitespace-nowrap"
                >
                  <span className="sm:hidden">View work</span>
                  <span className="hidden sm:inline">View projects</span>
                </a>
              </div>

              {/* Desktop Stats Row */}
              <div className="hero-enter hero-delay-4 hidden lg:flex flex-wrap items-center gap-x-8 gap-y-4 pt-6 border-t border-[#E4E9F2]">
                <div>
                  <p className="font-heading font-extrabold text-[26px] text-[#0B1530] leading-none">
                    {totalProjects}
                  </p>
                  <p className="text-[13px] text-[#5B6478] mt-1">
                    projects shipped
                  </p>
                </div>
                <span className="w-px h-8 bg-[#E4E9F2]" />
                <div>
                  <p className="font-heading font-extrabold text-[26px] text-[#0B1530] leading-none">
                    {totalCompanies}
                  </p>
                  <p className="text-[13px] text-[#5B6478] mt-1">companies</p>
                </div>
                <span className="w-px h-8 bg-[#E4E9F2]" />
                <div>
                  <p className="font-heading font-extrabold text-[26px] text-[#E5303F] leading-none">
                    {liveInProduction}
                  </p>
                  <p className="text-[13px] text-[#5B6478] mt-1">
                    live in production
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Portrait + Floating Glass Chips */}
            <div className="hero-enter hero-delay-2 flex flex-col items-center lg:items-end gap-7">
              <div className="relative w-[300px] sm:w-full sm:max-w-[390px] lg:max-w-[420px]">
                {/* Offset Outline Frame */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 translate-x-3 translate-y-3 sm:translate-x-4 sm:translate-y-4 rounded-[26px] sm:rounded-[32px] border-2 border-[#1F4FE0]/25 pointer-events-none"
                />

                {/* Portrait Card: 300x340 mobile, 420x500 desktop */}
                <div className="relative w-[300px] h-[340px] sm:w-full sm:h-auto sm:aspect-[420/500] rounded-[26px] sm:rounded-[32px] overflow-hidden bg-[#F5F7FC] border border-[#E4E9F2] shadow-[0_20px_50px_rgba(11,21,48,0.12)]">
                  <img
                    src="/sohaib-portrait.webp"
                    alt="Sohaib Mehmood — AI Automation & Full Stack Developer"
                    width={420}
                    height={500}
                    fetchPriority="high"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Floating Chip 1 */}
                <div className="float-chip-1 absolute -left-3 sm:-left-6 top-5 sm:top-10 bg-white/92 backdrop-blur-md border border-[#E4E9F2] shadow-[0_12px_30px_rgba(11,21,48,0.1)] rounded-2xl px-3 py-2 sm:px-4 sm:py-3 flex items-center gap-2 sm:gap-3">
                  <span className="w-7 h-7 sm:w-9 sm:h-9 rounded-xl bg-[#1F4FE0]/10 text-[#1F4FE0] flex items-center justify-center shrink-0">
                    <PhoneCall className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </span>
                  <div>
                    <p className="font-heading font-bold text-[11.5px] sm:text-[13px] text-[#0B1530] leading-tight">
                      <span className="sm:hidden">AI voice</span>
                      <span className="hidden sm:inline">AI voice agents</span>
                    </p>
                    <p className="text-[10.5px] sm:text-[12px] text-[#5B6478] mt-0.5">
                      <span className="sm:hidden">FreeSWITCH</span>
                      <span className="hidden sm:inline">
                        FreeSWITCH · LLMs
                      </span>
                    </p>
                  </div>
                </div>

                {/* Floating Chip 2 */}
                <div className="float-chip-2 absolute -right-3 sm:-right-6 bottom-5 sm:bottom-10 bg-white/92 backdrop-blur-md border border-[#E4E9F2] shadow-[0_12px_30px_rgba(11,21,48,0.1)] rounded-2xl px-3 py-2 sm:px-4 sm:py-3 flex items-center gap-2 sm:gap-3">
                  <span className="w-7 h-7 sm:w-9 sm:h-9 rounded-xl bg-[#E5303F]/10 text-[#E5303F] flex items-center justify-center shrink-0">
                    <Workflow className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </span>
                  <div>
                    <p className="font-heading font-bold text-[11.5px] sm:text-[13px] text-[#0B1530] leading-tight">
                      n8n &amp; Make
                    </p>
                    <p className="text-[10.5px] sm:text-[12px] text-[#5B6478] mt-0.5">
                      <span className="sm:hidden">Automations</span>
                      <span className="hidden sm:inline">
                        Workflow automation
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Mobile / Tablet Stats Card (3 equal columns + dividers, last number RED) */}
              <div className="lg:hidden w-full card-surface rounded-[20px] grid grid-cols-3 divide-x divide-[#E4E9F2] py-4 px-2 text-center mt-1">
                <div className="px-2">
                  <p className="font-heading font-extrabold text-[22px] text-[#0B1530] leading-none">
                    {totalProjects}
                  </p>
                  <p className="text-[11.5px] text-[#5B6478] mt-1.5">
                    Projects
                  </p>
                </div>
                <div className="px-2">
                  <p className="font-heading font-extrabold text-[22px] text-[#0B1530] leading-none">
                    {totalCompanies}
                  </p>
                  <p className="text-[11.5px] text-[#5B6478] mt-1.5">
                    Companies
                  </p>
                </div>
                <div className="px-2">
                  <p className="font-heading font-extrabold text-[22px] text-[#E5303F] leading-none">
                    {liveInProduction}
                  </p>
                  <p className="text-[11.5px] text-[#5B6478] mt-1.5">
                    Live apps
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3) TECH MARQUEE */}
      <div
        aria-label="Technologies"
        className="w-full bg-[#0B1530] py-4 sm:py-5 overflow-hidden border-y border-white/10"
      >
        <div className="marquee-track">
          {[...marqueeTech, ...marqueeTech].map((tech, idx) => (
            <div
              key={`${tech}-${idx}`}
              className="flex items-center shrink-0 pr-6 sm:pr-8"
            >
              <span className="font-heading font-bold text-[17px] lg:text-[22px] text-white tracking-[-0.02em] whitespace-nowrap">
                {tech}
              </span>
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#E5303F] ml-6 sm:ml-8 shrink-0"
              />
            </div>
          ))}
        </div>
      </div>

      {/* 4) WHAT I DO (01) */}
      <About />

      {/* 5) EXPERIENCE (02) + EDUCATION */}
      <Experience />

      {/* 6) SKILLS (03) */}
      <Skills />

      {/* 7) PROJECTS (04) */}
      <Projects />

      {/* 8) TESTIMONIALS (05) */}
      <Testimonials />

      {/* 9) CONTACT (06) */}
      <Contact />

      {/* Mobile Sticky Bottom Bar */}
      <MobileStickyBar />
    </main>
  );
}
