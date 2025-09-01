"use client";
import React, { useState, useEffect, useMemo } from "react";
import { Check, X, Zap, Bot, ArrowLeft, ArrowRight } from "lucide-react";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";

const Comparison = () => {
  const [visibleIndex, setVisibleIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handlePrev = () => setVisibleIndex((prev) => Math.max(0, prev - 1));
  const handleNext = () => setVisibleIndex((prev) => Math.min(2, prev + 1));

  const visibleColumns = useMemo(() => {
    if (!isMobile) return [true, true, true];
    return [visibleIndex === 0, visibleIndex === 1, visibleIndex === 2];
  }, [isMobile, visibleIndex]);

  const data = [
    {
      feature: "Pricing & Billing",
      azure: {
        text: "Local VAT invoices via Nest Nepal, pay-as-you-go",
        icon: (
          <Check
            color="#1D8CD7"
            strokeWidth={3}
            size={30}
            className="inline-block py-1"
          />
        ),
      },
      aws: {
        text: "USD-only, complex billing",
        icon: (
          <X
            color="#BDBDBD"
            strokeWidth={3}
            size={30}
            className="inline-block py-1"
          />
        ),
      },
      gcp: {
        text: "Limited local billing, USD-only",
        icon: (
          <X
            color="#BDBDBD"
            strokeWidth={3}
            size={30}
            className="inline-block py-1"
          />
        ),
      },
    },
    {
      feature: "Local Support",
      azure: {
        text: "Local partner + Microsoft global support",
        icon: (
          <Check
            color="#1D8CD7"
            strokeWidth={3}
            size={30}
            className="inline-block py-1"
          />
        ),
      },
      aws: {
        text: "Limited local support, global ticketing",
        icon: (
          <X
            color="#BDBDBD"
            strokeWidth={3}
            size={30}
            className="inline-block py-1"
          />
        ),
      },
      gcp: {
        text: "Limited local support, global ticketing",
        icon: (
          <X
            color="#BDBDBD"
            strokeWidth={3}
            size={30}
            className="inline-block py-1"
          />
        ),
      },
    },
    {
      feature: "Integration & Ecosystem",
      azure: {
        text: "Works seamlessly with Microsoft 365, Teams, and Power BI",
        icon: (
          <Check
            color="#1D8CD7"
            strokeWidth={3}
            size={30}
            className="inline-block py-1"
          />
        ),
      },
      aws: {
        text: "Wide enterprise adoption & developer tools",
        icon: (
          <Zap
            strokeWidth={3}
            size={30}
            className="inline-block py-1 text-yellow-500"
          />
        ),
      },
      gcp: {
        text: "Best for analytics & AI, strong BigQuery integration",
        icon: <Bot strokeWidth={3} size={30} className="inline-block py-1" />,
      },
    },
    {
      feature: "Security & Compliance",
      azure: {
        text: "SOC, ISO, HIPAA, GDPR, enterprise-ready",
        icon: (
          <Check
            color="#1D8CD7"
            strokeWidth={3}
            size={30}
            className="inline-block py-1"
          />
        ),
      },
      aws: {
        text: "Broad compliance, complex setup",
        icon: (
          <Zap
            strokeWidth={3}
            size={30}
            className="inline-block py-1 text-yellow-500"
          />
        ),
      },
      gcp: {
        text: "Strong AI/data protection compliance globally",
        icon: (
          <Zap
            strokeWidth={3}
            size={30}
            className="inline-block py-1 text-yellow-500"
          />
        ),
      },
    },
    {
      feature: "Popular Use Cases in Nepal",
      azure: {
        text: "SMEs, enterprises, education, fintech, government",
        icon: (
          <Check
            color="#1D8CD7"
            strokeWidth={3}
            size={30}
            className="inline-block py-1"
          />
        ),
      },
      aws: {
        text: "Startups, dev-heavy teams, international products",
        icon: (
          <Zap
            strokeWidth={3}
            size={30}
            className="inline-block py-1 text-yellow-500"
          />
        ),
      },
      gcp: {
        text: "AI, ML, data-driven startups",
        icon: <Bot strokeWidth={3} size={30} className="inline-block py-1" />,
      },
    },
    {
      feature: "AI & Innovation",
      azure: {
        text: "Azure AI with OpenAI, Meta, Microsoft models, enterprise-ready",
        icon: (
          <Check
            color="#1D8CD7"
            strokeWidth={3}
            size={30}
            className="inline-block py-1"
          />
        ),
      },
      aws: {
        text: "Powerful AI/ML, harder for Nepali SMEs",
        icon: (
          <Zap
            strokeWidth={3}
            size={30}
            className="inline-block py-1 text-yellow-500"
          />
        ),
      },
      gcp: {
        text: "BigQuery + Vertex AI lead analytics & AI adoption",
        icon: <Bot strokeWidth={3} size={30} className="inline-block py-1" />,
      },
    },
    {
      feature: "Disaster Recovery & Backup",
      azure: {
        text: "Hybrid cloud, on-prem, VMware, SQL, SAP supported",
        icon: (
          <Check
            color="#1D8CD7"
            strokeWidth={3}
            size={30}
            className="inline-block py-1"
          />
        ),
      },
      aws: {
        text: "No localized disaster recovery in Nepal",
        icon: (
          <X
            color="#BDBDBD"
            strokeWidth={3}
            size={30}
            className="inline-block py-1"
          />
        ),
      },
      gcp: {
        text: "Tools exist, but adoption is minimal",
        icon: (
          <Zap
            strokeWidth={3}
            size={30}
            className="inline-block py-1 text-yellow-500"
          />
        ),
      },
    },
  ];

  const headers = [
    {
      name: "Microsoft Azure",
      color:
        "bg-gradient-to-r from-[#006DC1] to-[#2C9DE3] bg-clip-text text-transparent",
    },
    {
      name: "Amazon Web Services",
      color:
        "bg-gradient-to-r from-[#ECAC7E] to-[#E28B11] bg-clip-text text-transparent",
    },
    {
      name: "Google Cloud (GCP)",
      color: "text-[#75A5FF]",
    },
  ];

  return (
    <div className="container my-12">
      <div
        className={
          "grid grid-cols-2 md:grid-cols-4 gap-4 pb-6 " + montserratfont
        }
      >
        <div>
          {" "}
          {isMobile && (
            <div className="flex justify-center gap-4 mb-4">
              <button
                onClick={handlePrev}
                disabled={visibleIndex === 0}
                className="p-2 border rounded disabled:opacity-50"
              >
                <ArrowLeft size={20} />
              </button>
              <button
                onClick={handleNext}
                disabled={visibleIndex === 2}
                className="p-2 border rounded disabled:opacity-50"
              >
                <ArrowRight size={20} />
              </button>
            </div>
          )}
        </div>
        {headers.map((h, i) =>
          visibleColumns[i] ? (
            <div
              key={i}
              className={`flex justify-center font-bold text-lg md:text-2xl text-center ${h.color}`}
            >
              {h.name}
            </div>
          ) : null
        )}
      </div>

      <div className={"rounded-b-lg " + poppinsfont}>
        {data.map((row, idx) => (
          <div
            key={idx}
            className={`grid grid-cols-2 md:grid-cols-4 gap-4 ${
              idx % 2 === 0 ? "bg-[#F3F3F3]" : "bg-white"
            }`}
          >
            <div className="p-3 font-medium text-[#7D7D7D] flex items-center">
              {row.feature}
            </div>

            {visibleColumns[0] && (
              <div className="p-3 text-sm text-center text-[#7D7D7D]">
                <div className="flex justify-center">{row.azure.icon}</div>
                {row.azure.text}
              </div>
            )}

            {visibleColumns[1] && (
              <div className="p-3 text-sm text-center text-[#7D7D7D]">
                <div className="flex justify-center">{row.aws.icon}</div>
                {row.aws.text}
              </div>
            )}

            {visibleColumns[2] && (
              <div className="p-3 text-sm text-center text-[#7D7D7D]">
                <div className="flex justify-center">{row.gcp.icon}</div>
                {row.gcp.text}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Comparison;