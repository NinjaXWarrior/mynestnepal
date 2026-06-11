import React from "react";

// Data constant extracted from image_a366a1.png
const USE_CASES_DATA = [
  {
    id: 1,
    title: "Single Source of Truth ",
    description:
      "Link multiple databases into one unified system, ensuring accurate and consistent information across teams.",
    icon: "🌐",
  },
  {
    id: 2,
    title: "Enterprise & Self-Service BI ",
    description:
      "Combine deep corporate analysis with simple tools, letting any user explore files and build custom reports.",
    icon: "🔗",
  },
  {
    id: 3,
    title: "Integrated App Analytics ",
    description:
      "Link your analytics with existing daily tools to see key performance metrics without switching screens.",
    icon: "📈",
  },
  {
    id: 4,
    title: "Data Access for Everyone",
    description:
      "Help every team member read and understand dashboards easily with an organized and friendly visual layout.",
    icon: "👥",
  },
  {
    id: 5,
    title: "Embedded Data Experiences",
    description:
      "Insert interactive charts directly into your client portals to share business insights safely with viewers.",
    icon: "👆",
  },
  {
    id: 6,
    title: "Quick Report Creation",
    description:
      "Start instantly with pre-built templates and smart visual tools to generate clean reports in just minutes",
    icon: "📰",
  },
];

export const UseCases = () => {
  return (
    <section
      className="relative w-full  px-8 py-16 md:px-16 lg:px-24 bg-cover bg-center bg-no-repeat flex flex-col justify-center font-sans text-[#111111]"
      style={{
        backgroundImage: "url('/revamp/microsoft-powerbi/UseCasebg.webp')",
      }}
    >
      {/* Header Area */}
      <div className="max-w-7xl mx-auto w-full mb-16">
        <span className="inline-block bg-[#FCE3D2] text-[#A35216] text-xs font-semibold px-3 py-1 rounded-full mb-4">
          Power BI Capabilities
        </span>
        <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#111111]">
          Core Capabilities of Microsoft Power BI
        </h2>
      </div>

      {/* Grid Features */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
        {USE_CASES_DATA.map((item) => (
          <div key={item.id} className="flex flex-col items-start space-y-4">
            {/* Icon Wrapper */}
            <div className="w-10 h-10 flex items-center justify-center bg-white rounded-lg shadow-sm border border-gray-100 text-[#E37222] text-xl">
              {item.icon}
            </div>

            {/* Title with left accent border */}
            <div className="border-l-2 border-[#54B2D3] pl-3">
              <h3 className="text-lg font-semibold leading-snug text-[#111111]">
                {item.title}
              </h3>
            </div>

            {/* Description */}
            <p className="text-sm leading-relaxed text-[#444444] font-normal pl-3">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default UseCases;
