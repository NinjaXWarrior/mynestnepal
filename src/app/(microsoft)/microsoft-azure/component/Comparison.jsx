import React from "react";
import { Check, X, Zap, Bot } from "lucide-react";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";

const Comparison = () => {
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

  return (
    <div className="container my-8 md:my-12">
      {/* Header divider line */}
      <div className="hidden md:grid grid-cols-4 h-[2px] bg-[#D9D9D9] items-center justify-center">
        <div></div>
        <div className="h-[4px] relative bottom-[1px] bg-gradient-to-r from-[#006DC1] to-[#2C9DE3] w-full items-center justify-center rounded-xl"></div>
        <div></div>
        <div></div>
      </div>

      {/* Column headers */}
      <div
        className={
          "hidden md:grid grid-cols-4 gap-4 bg-white rounded-t-lg pb-4 md:pb-8 mt-6 pt-6 " +
          montserratfont
        }
      >
        <div></div>
        <div
          className={
            "flex justify-center items-center font-bold text-xl md:text-2xl leading-[130%] bg-gradient-to-r from-[#006DC1] to-[#2C9DE3] bg-clip-text text-transparent " +
            montserratfont
          }
        >
          Microsoft Azure
        </div>

        <div
          className={
            "flex justify-center items-center font-bold text-xl md:text-2xl leading-[130%] bg-gradient-to-r from-[#ECAC7E] to-[#E28B11] bg-clip-text text-transparent " +
            montserratfont
          }
        >
          Amazon Web Services
        </div>
        <div
          className={
            "flex justify-center items-center font-bold text-xl md:text-2xl leading-[130%] text-[#75A5FF] " +
            montserratfont
          }
        >
          Google Cloud (GCP)
        </div>
      </div>

      {/* Mobile column headers */}
      <div className={"md:hidden grid grid-cols-1 gap-4 mt-6 " + montserratfont.className}>
        <div
          className={
            "flex justify-center items-center font-bold text-xl leading-[130%] bg-gradient-to-r from-[#006DC1] to-[#2C9DE3] bg-clip-text text-transparent py-2 " +
            montserratfont.className
          }
        >
          Microsoft Azure
        </div>
      </div>

      {/* Comparison table */}
      <div className={"rounded-b-lg " + poppinsfont}>
        {data.map((row, idx) => (
          <div key={idx}>
            {/* Desktop view */}
            <div
              className={`hidden md:grid grid-cols-4 gap-4 transition rounded-xl ${
                idx % 2 === 0 ? "bg-[#F3F3F3]" : "bg-white"
              } `}
            >
              <div className="p-4 font-medium text-[#7D7D7D] flex items-center ">
                {row.feature}
              </div>
              <div className="p-4 text-center text-[#7D7D7D] text-sm">
                <p>{row.azure.icon}</p>
                {row.azure.text}
              </div>
              <div className="p-4 text-center text-[#7D7D7D] text-sm">
                <p>{row.aws.icon}</p>
                {row.aws.text}
              </div>
              <div className="p-4 text-center text-[#7D7D7D] text-sm">
                <p>{row.gcp.icon}</p>
                {row.gcp.text}
              </div>
            </div>

            <div className="md:hidden">
              <div className={`p-3 font-medium text-[#7D7D7D] ${idx % 2 === 0 ? "bg-[#F3F3F3]" : "bg-white"} mt-2 rounded-t-lg`}>
                {row.feature}
              </div>
              
              <div className={`p-4 text-[#7D7D7D] text-sm flex items-start gap-3 ${idx % 2 === 0 ? "bg-[#F3F3F3]" : "bg-white"}`}>
                <div className="flex-shrink-0 mt-1">
                  {row.azure.icon}
                </div>
                <div>
                  <span className="font-semibold text-[#006DC1]">Azure: </span>
                  {row.azure.text}
                </div>
              </div>
              
              <div className={`p-4 text-[#7D7D7D] text-sm flex items-start gap-3 ${idx % 2 === 0 ? "bg-[#F3F3F3]" : "bg-white"}`}>
                <div className="flex-shrink-0 mt-1">
                  {row.aws.icon}
                </div>
                <div>
                  <span className="font-semibold text-[#E28B11]">AWS: </span>
                  {row.aws.text}
                </div>
              </div>
              
              <div className={`p-4 text-[#7D7D7D] text-sm flex items-start gap-3 rounded-b-lg ${idx % 2 === 0 ? "bg-[#F3F3F3]" : "bg-white"}`}>
                <div className="flex-shrink-0 mt-1">
                  {row.gcp.icon}
                </div>
                <div>
                  <span className="font-semibold text-[#75A5FF]">GCP: </span>
                  {row.gcp.text}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Comparison;