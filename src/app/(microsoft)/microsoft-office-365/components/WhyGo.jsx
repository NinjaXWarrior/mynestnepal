"use client";

import { Bot, Cpu, Layers, Network, Shield, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const services = [
  {
    icon: Bot,
    title: "Microsoft Word",
    description:
      "Create, edit, and share documents seamlessly. Office 365 Word includes collaboration tools, cloud access, and AI-assisted editing to improve document productivity.",
  },
  {
    icon: Cpu,
    title: " Microsoft Excel",
    description:
      "Analyze data, build complex spreadsheets, and visualize insights. Office 365 Excel empowers teams to make data-driven decisions faster with advanced formulas and analytics tools.",
  },
  {
    icon: Layers,
    title: " Microsoft PowerPoint",
    description:
      "Design professional presentations with templates, design suggestions, and real-time collaboration. Office 365 PowerPoint helps communicate ideas clearly and visually engage audiences.",
  },
  {
    icon: Network,
    title: "Microsoft Teams",
    description:
      "Collaborate in real time with chat, meetings, and file sharing. Office 365 Teams integrates apps and workflows to keep teams aligned and boost team productivity.",
  },
  {
    icon: Shield,
    title: "Microsoft Outlook",
    description:
      "Manage emails, calendars, and contacts efficiently. Office 365 Outlook streamlines communication and scheduling for efficient business communication.",
  },
  {
    icon: Zap,
    title: "OneDrive & SharePoint",
    description:
      "Securely store, share, and access files from anywhere. Office 365 OneDrive and SharePoint ensure reliable cloud file collaboration across your organization.",
  },
];

function ServiceCard({ icon: Icon, title, description }) {
  return (
    <div className="bg-white space-y-2 rounded-2xl px-5 2xl:px-6 pt-6 pb-14 shadow-sm border min-h-[310px] border-gray-100 hover:shadow-md transition-shadow duration-200 flex flex-col gap-3">
      <Image
        height={50}
        width={50}
        className="object-contain h-auto w-[50px]"
        src="/images/ltsc/azure_icon.png"
        alt="Azure Cover"
      />
      <h3 className="font-semibold text-gray-900 text-[18px] leading-snug mb-1">
        {title}
      </h3>
      <p className=" text-[16px] leading-relaxed">{description}</p>
    </div>
  );
}

export default function WhyGo({ bgColor = "white" }) {
  return (
    <section className="py-20" style={{ backgroundColor: `${bgColor}` }}>
      <div className="container">
        {/* Header */}
        <div className="text-center mb-[4rem]">
          <h2 className="heading2 mb-3">
            Explore the Full Range of Microsoft Office 365 Services
          </h2>
          <p className="paragraph max-w-3xl mx-auto">
            Unlock the power of cloud productivity with Microsoft Office 365,
            fully supported by Nest Nepal to help your business collaborate
            efficiently, streamline workflows, and stay connected.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          {/* Featured Card — Azure Copilot */}
          <div className="row-span-2 rounded-3xl bg-gray-100 relative overflow-hidden flex flex-col justify-end p-6 min-h-[350px] sm:min-h-[500px] 2xl:min-h-[700px]">
            <Image
              fill
              className="object-cover hidden md:block "
              src="/images/ltsc/azure_cover.png"
              alt="Azure Cover"
            />
            <Image
              fill
              className="object-cover block md:hidden "
              src="/images/copilot/azure_mobile.png"
              alt="Azure Cover"
            />
            {/* Decorative arc */}
            <div
              className="absolute inset-0 pointer-events-none"
              aria-hidden="true"
            >
              {/* Subtle gradient blob */}
              <div
                className="absolute"
                style={{
                  top: "5%",
                  left: "10%",
                  width: "60%",
                  height: "40%",
                  background:
                    "radial-gradient(ellipse at center, rgba(167,139,250,0.18) 0%, transparent 70%)",
                  borderRadius: "50%",
                }}
              />
            </div>

            {/* Content */}
            <div className="relative z-10">
              <h3 className="text-2xl font-normal text-gray-900 mb-2">
                Why Choose Microsoft Office 365 with Nest Nepal
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-5">
                Leverage cloud productivity solutions with expert Office 365
                support from Nest Nepal. Streamline workflows, improve team
                collaboration, and empower your organization to work smarter and
                faster.
              </p>
              <Link href="/microsoft-office-365">
                <button className="bg-[#0078D4] transition-colors text-white text-sm font-medium px-4 py-2.5 rounded-lg">
                  Explore the product
                </button>
              </Link>
            </div>
          </div>

          {/* 6 Service Cards across 3 columns × 2 rows */}
          {services.map((service, i) => (
            <ServiceCard key={i} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}
