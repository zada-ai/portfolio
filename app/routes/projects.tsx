import React, { useState } from "react";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { Link } from "react-router";
import SectionHeader from "../components/SectionHeader";
import Reveal from "../components/Reveal";
import {
  projectsData,
  type ProjectCategory,
  type ProjectItem,
} from "../data/portfolioData";
import { buildSeoMeta } from "../data/seo";

export function meta() {
  return buildSeoMeta({
    title: "Projects | Sohaib Mehmood — AI Agents, n8n & Full Stack Apps",
    description:
      "Explore 15 production projects by Sohaib Mehmood including Jadid Khata, Mere Swari, PingZaar, e-Power Education, UABAT, Vanta Dubai, AI Voice Agent, and n8n automations.",
    path: "/projects",
  });
}

const categories: ProjectCategory[] = [
  "All",
  "AI & Automation",
  "Full Stack & SaaS",
  "E-Commerce & Web",
  "Design & WordPress",
];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [showAll, setShowAll] = useState(false);

  const featuredProject = projectsData.find((p) => p.featured);

  const filteredList =
    activeCategory === "All"
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  const showFeatured =
    featuredProject &&
    (activeCategory === "All" || activeCategory === featuredProject.category);

  const gridSource = showFeatured
    ? filteredList.filter((p) => p.id !== featuredProject.id)
    : filteredList;

  const visibleGrid = showAll ? gridSource : gridSource.slice(0, 6);
  const hasMore = gridSource.length > 6;

  const renderCardAction = (project: ProjectItem) => {
    const btnClasses =
      "btn-lift press-scale w-10 h-10 rounded-full border border-[#E4E9F2] bg-white hover:bg-[#0B1530] hover:border-[#0B1530] hover:text-white text-[#0B1530] flex items-center justify-center shrink-0";

    if (project.liveUrl) {
      return (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${project.title}`}
          className={btnClasses}
        >
          <ArrowUpRight className="w-4 h-4 btn-arrow" />
        </a>
      );
    }

    if (project.internalRoute) {
      return (
        <Link
          to={project.internalRoute}
          aria-label={`View ${project.title}`}
          className={btnClasses}
        >
          <ArrowUpRight className="w-4 h-4 btn-arrow" />
        </Link>
      );
    }

    return (
      <a
        href="#contact"
        aria-label={`Ask about ${project.title}`}
        className={btnClasses}
      >
        <ArrowUpRight className="w-4 h-4 btn-arrow" />
      </a>
    );
  };

  const renderProjectCard = (project: ProjectItem) => (
    <article className="group card-surface card-hover press-scale rounded-[20px] overflow-hidden flex flex-col h-full">
      {/* 190px Preview */}
      <div className="relative h-[190px] w-full overflow-hidden bg-[#F5F7FC]">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="card-img-zoom w-full h-full object-cover object-top"
          />
        ) : (
          <div
            className={`card-img-zoom w-full h-full bg-gradient-to-br ${
              project.accent ?? "from-[#0B2A7A] to-[#1F4FE0]"
            } flex flex-col items-center justify-center p-6 text-center`}
          >
            <span className="w-11 h-11 rounded-2xl bg-white/15 backdrop-blur-sm text-white flex items-center justify-center mb-3">
              <Sparkles className="w-5 h-5" />
            </span>
            <span className="font-heading font-bold text-white text-[15px] leading-snug">
              {project.title}
            </span>
          </div>
        )}

        {project.isLive ? (
          <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0B1530]/82 backdrop-blur-md text-white text-[11.5px] font-medium">
            <span className="w-2 h-2 rounded-full bg-[#E5303F]" />
            Live
          </span>
        ) : project.badge ? (
          <span className="absolute top-3.5 left-3.5 inline-flex items-center px-3 py-1 rounded-full bg-[#0B1530]/75 backdrop-blur-md text-white text-[11.5px] font-medium">
            {project.badge}
          </span>
        ) : null}
      </div>

      {/* Body */}
      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <p className="font-heading font-semibold text-[11.5px] tracking-[0.12em] uppercase text-[#E5303F] mb-1.5">
          {project.category}
        </p>

        <h3 className="font-heading font-bold text-[18px] sm:text-[19px] text-[#0B1530] leading-snug mb-2">
          {project.title}
        </h3>

        <p className="text-[14.5px] leading-[1.6] text-[#5B6478] line-clamp-2 mb-5">
          {project.description}
        </p>

        <div className="mt-auto pt-4 border-t border-[#E4E9F2] flex items-end justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-full bg-[#F1F4FA] text-[#5B6478] text-[11.5px] font-medium"
              >
                {tag}
              </span>
            ))}
          </div>

          {renderCardAction(project)}
        </div>
      </div>
    </article>
  );

  return (
    <section
      id="projects"
      className="w-full bg-[#FFFFFF] py-16 sm:py-20 lg:py-28 border-t border-[#E4E9F2]"
    >
      <div className="max-w-[1280px] mx-auto px-5 lg:px-20">
        <Reveal>
          <SectionHeader
            number="04"
            label="PROJECTS"
            title="Projects in production"
            subtitle="Live SaaS platforms, AI voice agents, n8n workflow automations, CRMs, and international e-commerce stores."
            action={
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("All");
                  setShowAll((prev) => !prev);
                }}
                className="btn-lift press-scale inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#E4E9F2] hover:border-[#0B1530] bg-white text-[#0B1530] text-[14px] font-medium cursor-pointer"
              >
                <span>
                  {showAll
                    ? "Show featured"
                    : `All ${projectsData.length} projects`}
                </span>
                <ArrowRight className="w-4 h-4 btn-arrow" />
              </button>
            }
          />
        </Reveal>

        {/* Filter Pills: horizontal scroll on mobile, wrap on desktop */}
        <Reveal delay={60}>
          <div className="flex flex-nowrap sm:flex-wrap overflow-x-auto no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0 gap-2.5 mb-8 sm:mb-10">
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat);
                    setShowAll(false);
                  }}
                  className={`press-scale shrink-0 px-4 py-2 rounded-full text-[14px] font-medium transition cursor-pointer whitespace-nowrap ${
                    active
                      ? "bg-[#0B1530] text-white shadow-sm"
                      : "bg-[#F1F4FA] text-[#5B6478] hover:text-[#0B1530] hover:bg-[#E4E9F2]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Featured Card (Jadid Khata) */}
        {showFeatured && featuredProject && (
          <Reveal delay={100}>
            <div className="group card-surface card-hover rounded-[24px] overflow-hidden mb-8 sm:mb-10 grid grid-cols-1 lg:grid-cols-2">
              <a
                href={featuredProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative overflow-hidden bg-[#F5F7FC] h-[200px] sm:h-[260px] lg:h-auto lg:min-h-[340px] block"
              >
                <img
                  src={featuredProject.image}
                  alt={featuredProject.title}
                  loading="lazy"
                  className="card-img-zoom w-full h-full object-cover object-top"
                />
                <span className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0B1530]/82 backdrop-blur-md text-white text-[12px] font-medium">
                  <span className="w-2 h-2 rounded-full bg-[#E5303F]" />
                  Live · Featured
                </span>
              </a>

              <div className="p-6 sm:p-9 lg:p-10 flex flex-col justify-center">
                <p className="font-heading font-semibold text-[12px] tracking-[0.12em] uppercase text-[#E5303F] mb-2.5">
                  {featuredProject.category}
                </p>

                <h3 className="font-heading font-bold text-[24px] sm:text-[26px] lg:text-[32px] leading-[1.18] tracking-[-0.03em] text-[#0B1530] mb-3.5">
                  {featuredProject.title}
                </h3>

                <p className="text-[15px] sm:text-[15.5px] leading-[1.65] text-[#5B6478] mb-5 sm:mb-6">
                  {featuredProject.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6 sm:mb-7">
                  {featuredProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-[#F1F4FA] text-[#0B1530] text-[12.5px] font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div>
                  <a
                    href={featuredProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-lift press-scale w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 rounded-full bg-[#0B1530] hover:bg-[#1F4FE0] text-white text-[14.5px] font-medium"
                  >
                    <span>Visit live site</span>
                    <ArrowUpRight className="w-4 h-4 btn-arrow" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* Mobile Row Header with "Swipe ->" hint */}
        {!showAll && (
          <div className="flex sm:hidden items-center justify-between mb-4">
            <h3 className="font-heading font-bold text-[17px] text-[#0B1530]">
              More projects
            </h3>
            <span className="text-[13px] font-medium text-[#1F4FE0] inline-flex items-center gap-1">
              Swipe <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        )}

        {/* Mobile Swipe Carousel (280px cards, snap mandatory) OR stacked when expanded */}
        <div
          className={
            showAll
              ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
              : "flex sm:grid sm:grid-cols-2 lg:grid-cols-3 overflow-x-auto sm:overflow-visible snap-x snap-mandatory scroll-pl-5 sm:scroll-pl-0 gap-[14px] sm:gap-6 no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0 pb-2 sm:pb-0"
          }
        >
          {visibleGrid.map((project, idx) => (
            <div
              key={project.id}
              className={
                showAll
                  ? "w-full"
                  : "w-[280px] sm:w-auto shrink-0 snap-start"
              }
            >
              <Reveal delay={(idx % 3) * 70} className="h-full">
                {renderProjectCard(project)}
              </Reveal>
            </div>
          ))}
        </div>

        {/* Full-width Mobile / Centered Desktop Expand Button */}
        {hasMore && (
          <div className="mt-8 sm:mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="btn-lift press-scale w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 sm:py-3 rounded-full border border-[#E4E9F2] hover:border-[#0B1530] bg-white text-[#0B1530] text-[14.5px] font-medium cursor-pointer"
            >
              <span>
                {showAll
                  ? "Show fewer projects"
                  : `See all ${projectsData.length} projects`}
              </span>
              <ArrowRight className="w-4 h-4 btn-arrow" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
