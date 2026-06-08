import React from "react";
import Image from "next/image";

const gsvg1 = "/revamp/google/gsvg1.svg";
const gsvg2 = "/revamp/google/gsvg2.svg";
const gsvg3 = "/revamp/google/gsvg3.svg";
const gsvg4 = "/revamp/google/gsvg4.svg";
const gsvg5 = "/revamp/google/gsvg5.svg";
const gsvg6 = "/revamp/google/gsvg6.svg";
const gsvg7 = "/revamp/google/gsvg7.svg";
const gsvg8 = "/revamp/google/gsvg8.svg";
const gsvg9 = "/revamp/google/gsvg9.svg";
const gsvg10 = "/revamp/google/gsvg10.svg";
const gsvg11 = "/revamp/google/gsvg11.svg";
const gsvg12 = "/revamp/google/gsvg12.svg";
const gsvg13 = "/revamp/google/gsvg13.svg";
const gsvg14 = "/revamp/google/gsvg14.svg";
const gsvg15 = "/revamp/google/gsvg15.svg";
const gsvg16 = "/revamp/google/gsvg16.svg";

const services = [
  {
    name: "Gmail",
    icon: gsvg1,
  },
  {
    name: "Drive",
    icon: gsvg2,
  },
  {
    name: "Meet",
    icon: gsvg3,
  },
  {
    name: "Calendar",
    icon: gsvg4,
  },
  {
    name: "Chat",
    icon: gsvg5,
  },
  {
    name: "Gemini",
    icon: gsvg6,
  },
  {
    name: "Docs",
    icon: gsvg7,
  },
  {
    name: "Sheets",
    icon: gsvg8,
  },
  {
    name: "Slides",
    icon: gsvg9,
  },
  {
    name: "Vids",
    icon: gsvg10,
  },
  {
    name: "Keep",
    icon: gsvg11,
  },
  {
    name: "Sites",
    icon: gsvg12,
  },
  {
    name: "Forms",
    icon: gsvg13,
  },
  {
    name: "Tasks",
    icon: gsvg14,
  },
  {
    name: "NotebookLM",
    icon: gsvg15,
  },
  {
    name: "AppSheet",
    icon: gsvg16,
  },
];

export default function WorkspaceServices() {
  return (
    <section className="w-full min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 py-16 px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center">
      <div className="container w-full text-center">
        {/* Main Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-slate-800 tracking-tight mb-16">
          What’s Included in Our Google Services?
        </h2>

        {/* Value Propositions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 mb-20 text-center">
          {/* Card 1 */}
          <div className="flex flex-col items-center max-w-sm mx-auto">
            <h3 className="text-xl lg:text-2xl font-medium text-slate-800 mb-3">
              Built-in Gemini
            </h3>
            <p className="text-sm lg:text-base text-slate-500 leading-relaxed">
              Gemini AI integrates across Workspace to help teams draft emails,
              summarize complex documents, and automate repetitive daily tasks
            </p>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col items-center max-w-sm mx-auto">
            <h3 className="text-xl lg:text-2xl font-medium text-slate-800 mb-3">
              Cloud-First Collaboration
            </h3>
            <p className="text-sm lg:text-base text-slate-500 leading-relaxed">
              Teams collaborate in real time across Gmail, Docs, Sheets, and
              Drive from any device with tools that stay automatically updated.
            </p>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col items-center max-w-sm mx-auto">
            <h3 className="text-xl lg:text-2xl font-medium text-slate-800 mb-3">
              Enterprise-grade security
            </h3>
            <p className="text-sm lg:text-base text-slate-500 leading-relaxed">
              Advanced admin controls, data loss prevention, and secure
              compliance-ready infrastructure protect critical business files
              and emails.
            </p>
          </div>
        </div>

        {/* Divider text */}
        <div className="mb-10">
          <h4 className="text-lg lg:text-xl font-medium text-slate-800">
            Google Workspace includes:
          </h4>
        </div>

        {/* Icons Grid */}
        <div className="flex gap-8 items-center flex-wrap justify-center ">
          {services.map((service, index) => (
            <div
              key={index}
              className="flex flex-col items-center space-y-2 group cursor-pointer"
            >
              <div className="transition-transform duration-200 group-hover:scale-110">
                <Image
                  src={service.icon}
                  alt={service.name}
                  width={43}
                  height={43}
                  className="object-contain"
                />
              </div>
              <span className="text-xs text-nowrap lg:text-sm text-slate-600 font-medium text-center wrap-break-words max-w-[70px]">
                {service.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
