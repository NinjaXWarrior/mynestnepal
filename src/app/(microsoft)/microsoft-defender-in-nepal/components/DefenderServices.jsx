"use client";
import React from "react";
// Note: If you don't use lucide-react, you can replace these with your own SVG icons
import {
  Brain,
  ShieldCheck,
  Phone,
  AlertTriangle,
  Key,
  Headphones,
  Award,
  Mail,
  MessageSquare,
} from "lucide-react";

export default function DefenderServices() {
  const [showAll, setShowAll] = React.useState(true);

  const services = [
    {
      icon: <Brain className="w-6 h-6 text-blue-600" />,
      title: "Next‑Generation Antivirus & Anti‑Malware",
      description:
        "Cloud‑delivered, machine‑learning‑driven protection against ransomware, fileless attacks, and zero‑day threats.",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-blue-600" />,
      title: "Endpoint Detection & Response (EDR)",
      description:
        "Real‑time behaviour monitoring, automated alert prioritisation, and deep investigation tools to uncover hidden attacks.",
    },
    {
      icon: <Phone className="w-6 h-6 text-blue-600" />,
      title: "Automated Investigation & Remediation",
      description:
        "Self‑healing endpoints that contain and remove threats without manual intervention - saving your IT team hours.",
    },
    {
      icon: <AlertTriangle className="w-6 h-6 text-blue-600" />,
      title: "Cross‑Platform Coverage",
      description:
        "Protect Windows, macOS, Linux, Android, and iOS from a single console.",
    },
    {
      icon: <Key className="w-6 h-6 text-blue-600" />,
      title: "Identity & Access Management",
      description:
        "Integrate with Microsoft Entra ID to enforce conditional access and multi‑factor authentication.",
    },
    {
      icon: <Headphones className="w-6 h-6 text-blue-600" />,
      title: "Vulnerability Management",
      description:
        "Discover, assess, and prioritize security gaps. Patch what matters first based on real-world exploit risk.",
    },
    {
      icon: <Award className="w-6 h-6 text-blue-600" />,
      title: "Threat Intelligence Integration",
      description:
        "Leverages global Microsoft threat data to detect emerging attacks faster and improve detection accuracy.",
    },
    {
      icon: <Mail className="w-6 h-6 text-blue-600" />,
      title: "Cloud Security Posture Management",
      description:
        " Continuously monitors cloud workloads and configurations to identify misconfigurations and reduce attack surface.",
    },
    {
      icon: <MessageSquare className="w-6 h-6 text-blue-600" />,
      title: "Centralized Security Dashboard",
      description:
        " Unified security view across endpoints, identities, emails, and cloud apps for simplified monitoring and control.",
    },
  ];

  return (
    <section className="w-full py-16 px-4 sm:px-6 lg:px-8 flex flex-col items-center container mx-auto">
      {/* Header Heading */}
      <h2 className="text-3xl font-bold text-center tracking-tight text-slate-900 sm:text-4xl mb-16">
        Why Choose Microsoft Defender ?
      </h2>

      {/* Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10 w-full ">
        {services
          // 1. Only slice down to 6 elements (first two rows) if showAll is false
          .slice(0, showAll ? services.length : 9)
          .map((service, index) => {
         

            return (
              <div
                key={index}
                className={`flex flex-col items-center sm:items-start text-center sm:text-left p-2 transition-all duration-300 `}
              >
                {/* White Rounded Square Icon Wrapper */}
                <div className="flex items-center justify-center w-12 h-12 bg-white rounded-2xl shadow-sm border border-white/60 mb-5">
                  {service.icon}
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-slate-900 tracking-wide mb-3">
                  {service.title}
                </h3>
                <p className="text-slate-600  leading-relaxed max-w-[280px] sm:max-w-none">
                  {service.description}
                </p>
              </div>
            );
          })}
      </div>

      {/* Action Button */}
      {/* <div className="mt-12">
        <button
          onClick={() => setShowAll(!showAll)}
          className="inline-flex items-center justify-center px-6 py-2.5 border border-blue-500 text-blue-600 font-medium rounded-lg hover:bg-blue-50 transition-colors duration-200 focus:outline-none"
        >
          {showAll ? "View Less" : "View More"}
        </button>
      </div> */}
    </section>
  );
}
