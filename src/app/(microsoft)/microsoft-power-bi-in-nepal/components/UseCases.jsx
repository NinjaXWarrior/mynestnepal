import React from "react";

// Data constant extracted from image_a366a1.png
const USE_CASES_DATA = [
  {
    id: 1,
    title: "Establish a governed source of truth",
    description:
      "Connect all your disparate data sources in the same environment to establish a single source of truth for all your data.",
    // Replace with your actual icon component or image source
    icon: "🌐",
  },
  {
    id: 2,
    title: "Unify enterprise scale and self service",
    description:
      "Combine enterprise-scale and self-service BI to drive insights and innovation at every level of your organization.",
    icon: "🔗",
  },
  {
    id: 3,
    title: "Infuse data experiences everywhere",
    description:
      "Bridge the gap between insights and decisions through interoperation with the apps people use every day.",
    icon: "📈",
  },
  {
    id: 4,
    title: "Empower anyone to work with data",
    description:
      "Ensure everyone can explore data with an easy-to-use interface, free training resources, and an array of accessibility features.",
    icon: "👥",
  },
  {
    id: 5,
    title: "Get started immediately",
    description:
      "Start quickly with an easy-to-use report-creation experience, AI-generated reports, and hundreds of report templates.",
    icon: "👆",
  },
  {
    id: 6,
    title: "Embed BI reports for your customers",
    description:
      "Improve usability and user engagement in your own apps by using Power BI Embedded to embed stunning reports.",
    icon: "📰",
  },
];

export const UseCases = () => {
  return (
    <section
      className="relative w-full min-h-screen px-8 py-16 md:px-16 lg:px-24 bg-cover bg-center bg-no-repeat flex flex-col justify-center font-sans text-[#111111]"
      style={{
        // Replace with your actual background image file/path
        backgroundImage:
          "linear-gradient(to bottom right, rgba(240,253,244,0.7), rgba(239,246,255,0.7)), url('path-to-your-bg-image.png')",
      }}
    >
      {/* Header Area */}
      <div className="max-w-7xl mx-auto w-full mb-16">
        <span className="inline-block bg-[#FCE3D2] text-[#A35216] text-xs font-semibold px-3 py-1 rounded-full mb-4">
          Use Cases
        </span>
        <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#111111]">
          See what you can do with Power BI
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
