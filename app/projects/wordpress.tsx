import React from "react";
import { ArrowLeft, Check } from "lucide-react";
import { buildSeoMeta } from "../data/seo";

export function meta() {
  return buildSeoMeta({
    title: "WordPress & WooCommerce Projects | Sohaib Mehmood",
    description:
      "Business and WooCommerce websites built with WordPress, Elementor, and custom theme development by Sohaib Mehmood.",
    path: "/projects/wordpress",
  });
}

const features = [
  "Modern WordPress & WooCommerce Storefront",
  "Custom Elementor Page Layouts",
  "Mobile-Responsive Product Catalog",
  "Optimized Checkout & Navigation",
];

export default function WordpressProject() {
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
          GALLERY · WORDPRESS
        </p>
        <h1 className="font-heading font-bold text-[34px] lg:text-[46px] tracking-[-0.03em] text-[#0B1530] mb-4">
          WordPress E-Commerce Website
        </h1>
        <p className="text-[17px] text-[#5B6478] max-w-2xl mb-12">
          Business and WooCommerce website built with WordPress, Elementor, and
          custom theme styling.
        </p>

        <div className="card-surface rounded-[20px] overflow-hidden bg-[#F5F7FC] max-w-3xl">
          <img
            src="/img for portfolio/screencapture-localhost-wordpress-2026-01-25-03_30_10.webp"
            alt="WordPress e-commerce screenshot"
            loading="lazy"
            className="w-full h-auto object-cover"
          />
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
