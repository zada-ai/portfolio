import React from "react";
import { ArrowLeft, Check } from "lucide-react";
import { buildSeoMeta } from "../data/seo";

export function meta() {
  return buildSeoMeta({
    title: "Full Stack E-Commerce Projects | Sohaib Mehmood",
    description:
      "Gallery of custom full-stack e-commerce web apps built with React, Laravel, PHP, Tailwind CSS, and MySQL by Sohaib Mehmood.",
    path: "/projects/fullstack",
  });
}

const images = [
  "/img for portfolio/screencapture-127-0-0-1-8000-buy-2026-02-20-15_57_00 (1).webp",
  "/img for portfolio/screencapture-127-0-0-1-8000-2026-02-20-15_56_12.webp",
  "/img for portfolio/screencapture-127-0-0-1-8000-admin-placed-orders-2026-02-20-15_58_09.webp",
  "/img for portfolio/screencapture-localhost-Ecommerce-site-2026-02-20-22_10_01.webp",
  "/img for portfolio/screencapture-localhost-Ecommerce-site-UserView-AllBracelets-php-2026-02-20-19_36_27 (1).webp",
  "/img for portfolio/screencapture-localhost-Ecommerce-site-UserView-AllCandle-php-2026-02-20-22_11_59.webp",
  "/img for portfolio/screencapture-portfolio-bitzsol-2026-02-20-22_16_15.webp",
];

const features = [
  "Custom E-Commerce Storefront & Checkout",
  "Built with Laravel, PHP, React & MySQL",
  "Admin Order & Product Management Panel",
  "Responsive Layout & Clean UI Architecture",
];

export default function FullstackProject() {
  return (
    <section className="bg-[#FFFFFF] text-[#0B1530] min-h-screen py-16 lg:py-24">
      <div className="max-w-[1280px] mx-auto px-5 lg:px-20">
        <a
          href="/#projects"
          className="btn-lift inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#E4E9F2] text-[14px] font-medium text-[#0B1530] hover:border-[#0B1530] mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to projects</span>
        </a>

        <p className="font-heading font-semibold text-[13px] tracking-[0.14em] uppercase text-[#E5303F] mb-3">
          GALLERY · FULL STACK
        </p>
        <h1 className="font-heading font-bold text-[34px] lg:text-[46px] tracking-[-0.03em] text-[#0B1530] mb-4">
          Full Stack E-Commerce Projects
        </h1>
        <p className="text-[17px] text-[#5B6478] max-w-2xl mb-12">
          Custom full-stack e-commerce applications with storefront catalogs,
          shopping carts, checkout flows, and admin order management panels.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {images.map((src, idx) => (
            <div
              key={idx}
              className="card-surface rounded-[20px] overflow-hidden bg-[#F5F7FC]"
            >
              <img
                src={src}
                alt={`Full stack project screenshot ${idx + 1}`}
                loading="lazy"
                className="w-full h-auto object-cover"
              />
            </div>
          ))}
        </div>

        <div className="card-surface rounded-[20px] p-8 mt-12">
          <h2 className="font-heading font-bold text-[22px] text-[#0B1530] mb-5">
            Key Features
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {features.map((feat) => (
              <li
                key={feat}
                className="flex items-center gap-3 text-[15px] text-[#5B6478]"
              >
                <span className="w-5 h-5 rounded-full bg-[#1F4FE0]/10 text-[#1F4FE0] flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 stroke-[2.6]" />
                </span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
