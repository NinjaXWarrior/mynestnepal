"use client";

import { useRouter } from "next/navigation";
import ReusableGridFAQ from "@/components/reusables/GridFAQ";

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
  const router = useRouter();

  return (
    <ReusableGridFAQ
      title="Unleash Innovation and Efficiency of Google Cloud Console For your Business Growth"
      desc="Explore what makes Google Cloud Console ideal for modern teams, from AI-enabled workflows to enterprise-grade security and analytics for smarter, faster decisions."
      data={FEATURES_DATA}
      titleClassName="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#1e293b] leading-[1.2]"
      buttonText="Get Started"
      buttonClick={() => router.push("/contact")}
      buttonClassName="bg-[#1A73E8] hover:bg-[#1558b5]"
    />
  );
}