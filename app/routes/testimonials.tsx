import React from "react";
import { ArrowRight, Quote } from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import Reveal from "../components/Reveal";
import { testimonialsData } from "../data/portfolioData";

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="w-full bg-[#F5F7FC] py-16 sm:py-20 lg:py-28 border-y border-[#E4E9F2]"
    >
      <div className="max-w-[1280px] mx-auto px-5 lg:px-20">
        <Reveal>
          <div className="flex items-end justify-between gap-4">
            <div className="flex-1">
              <SectionHeader
                number="05"
                label="TESTIMONIALS"
                title="What clients say"
                subtitle="Feedback from founders, directors, and operations teams I've built automation and software for."
              />
            </div>
          </div>
        </Reveal>

        {/* Mobile Swipe Hint */}
        <div className="flex sm:hidden items-center justify-end -mt-4 mb-3">
          <span className="text-[13px] font-medium text-[#1F4FE0] inline-flex items-center gap-1">
            Swipe <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>

        {/* Mobile 290px Swipe Carousel / Desktop 3-col Grid */}
        <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 overflow-x-auto sm:overflow-visible snap-x snap-mandatory scroll-pl-5 sm:scroll-pl-0 gap-[14px] sm:gap-6 no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0 pb-2 sm:pb-0">
          {testimonialsData.map((item, idx) => (
            <div
              key={item.name}
              className="w-[290px] sm:w-auto shrink-0 snap-start"
            >
              <Reveal delay={idx * 90} className="h-full">
                <div className="card-surface card-hover rounded-[20px] p-6 sm:p-7 lg:p-8 flex flex-col h-full">
                  <span className="w-10 h-10 rounded-xl bg-[#1F4FE0]/10 text-[#1F4FE0] flex items-center justify-center mb-5 sm:mb-6">
                    <Quote className="w-5 h-5" />
                  </span>

                  <p className="text-[16px] sm:text-[17px] lg:text-[19px] leading-[1.6] text-[#0B1530] font-normal mb-7 sm:mb-8 flex-1">
                    "{item.quote}"
                  </p>

                  <div className="flex items-center gap-3.5 pt-5 border-t border-[#E4E9F2]">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover border border-[#E4E9F2]"
                      />
                    ) : (
                      <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-[#1F4FE0] to-[#0B2A7A] text-white font-heading font-bold text-[14px] sm:text-[15px] flex items-center justify-center shrink-0">
                        {item.initials}
                      </div>
                    )}

                    <div>
                      <h3 className="font-heading font-bold text-[15px] sm:text-[15.5px] text-[#0B1530]">
                        {item.name}
                      </h3>
                      <p className="text-[13px] sm:text-[13.5px] text-[#5B6478]">
                        {item.role}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
