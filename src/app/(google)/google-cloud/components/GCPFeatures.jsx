"use client";

import Link from "next/link";
import React, { useRef, useState } from "react";
import GsapFaq from "@/components/reusables/GsapFaq";

// Structured features dataset using copy parameters from your original file template
const FEATURES_DATA = [
  {
    id: "op1",
    label: "AI and Machine Learning",
    headline: "Innovation Accelerated with AI and Machine Learning",
    description: "Stay ahead of the competition by integrating machine learning and AI into business processes, unlocking innovation and efficiency."
  },
  {
    id: "op2",
    label: "Strategic Analytics",
    headline: "Strategic Analytics for Informed Startup Decisions",
    description: "Gain actionable insights with powerful analytics tools, empowering startups with data-driven decisions for strategic business moves."
  },
  {
    id: "op3",
    label: "Optimized Costs",
    headline: "Optimized Costs for Startup Budgets and Enterprise Scalability",
    description: "Maximize budget efficiency with proven strategies for optimizing cloud resources, ensuring cost-effectiveness for startups and scalability for enterprises."
  },
  {
    id: "op4",
    label: "Business Resilience",
    headline: "Transparent Processes and Proactive Support for Business Resilience",
    description: "Benefit from open communication, collaborative processes, and proactive support services, ensuring resilience and agility in your business operations."
  },
  {
    id: "op5",
    label: "Robust Data Protection",
    headline: "Enterprise-Grade Security for Robust Data Protection",
    description: "Ensure the highest level of data protection with robust security measures, meeting compliance standards crucial for enterprise operations."
  }
];

export default function GCPFeatures() {
  const [activeIndex, setActiveIndex] = useState(0);
  const contentRefs = useRef([]);

  const faqData = FEATURES_DATA.map((feature) => ({
    question: feature.headline,
    answer: feature.description
  }));

  return (
    <section className="w-full bg-white text-zinc-900 py-16 md:py-24 px-4 sm:px-8 lg:px-16 selection:bg-blue-50">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div className="space-y-6 lg:sticky lg:top-28">

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#1e293b] leading-[1.2]">
              Unleash Innovation and Efficiency of Google Cloud Console For your Business Growth
            </h2>
            <p className="text-zinc-600 text-sm md:text-base leading-relaxed max-w-xl">
              Explore what makes Google Cloud Console ideal for modern teams,
              from AI-enabled workflows to enterprise-grade security and
              analytics for smarter, faster decisions.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md bg-[#1A73E8] px-6 py-3 text-sm md:text-base font-semibold text-white transition-colors duration-200 hover:bg-[#1558b5]"
            >
              Get Started
            </Link>
          </div>

          <div className="w-full ">
            <GsapFaq
              py="py-2"
              pr="pr-0"
              data={faqData}
              contentRefs={contentRefs}
              activeIndex={activeIndex}
              setActiveIndex={setActiveIndex}
              titleClassName="text-[#1A73E8]"

            />
          </div>
        </div>
      </div>
    </section>
  );
}