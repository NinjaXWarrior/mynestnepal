import React from "react";

// Data constant extracted from image_a366a1.png
const USE_CASES_DATA = [
  {
    id: 1,
    title: "Single Source of Truth ",
    description:
      "Link multiple databases into one unified system, ensuring accurate and consistent information across teams.",
    icon: "/revamp/microsoft-powerbi/usecase1.svg",
  },
  {
    id: 2,
    title: "Enterprise & Self-Service BI ",
    description:
      "Combine deep corporate analysis with simple tools, letting any user explore files and build custom reports.",
    icon: "/revamp/microsoft-powerbi/usecase2.svg",
  },
  {
    id: 3,
    title: "Integrated App Analytics ",
    description:
      "Link your analytics with existing daily tools to see key performance metrics without switching screens.",
    icon: "/revamp/microsoft-powerbi/usecase3.svg",
  },
  {
    id: 4,
    title: "Data Access for Everyone",
    description:
      "Help every team member read and understand dashboards easily with an organized and friendly visual layout.",
    icon: "/revamp/microsoft-powerbi/usecase4.svg",
  },
  {
    id: 5,
    title: "Embedded Data Experiences",
    description:
      "Insert interactive charts directly into your client portals to share business insights safely with viewers.",
    icon: "/revamp/microsoft-powerbi/usecase5.svg",
  },
  {
    id: 6,
    title: "Quick Report Creation",
    description:
      "Start instantly with pre-built templates and smart visual tools to generate clean reports in just minutes",
    icon: "/revamp/microsoft-powerbi/usecase6.svg",
  },
];

export const UseCases = () => {
  return (
    <section
      className="relative w-full  px-8 py-16 md:px-16 lg:px-24 bg-cover bg-center bg-no-repeat flex flex-col justify-center text-[#111111]"

      style={{
        backgroundImage: "url('/revamp/microsoft-powerbi/usecasebg.webp')"
      }}
    >
      {/* Header Area */}
      <div className="max-w-7xl mx-auto w-full mb-16">
<<<<<<< Updated upstream
        <span className="inline-block bg-linear-to-r from-[#FFAF0F]/30 to-[#FF7605]/30 text-[#1C1C1C] text-xs md:text-sm font-medium px-3 py-1 rounded-full mb-1">
=======
        <span className="inline-block bg-gradient-to-r from-[#FFAF0F]/30 to-[#FF7605]/30 text-[#1C1C1C] text-xs md:text-sm font-medium px-3 py-1 rounded-full mb-1">
>>>>>>> Stashed changes
          Power BI Capabilities
        </span>
        <h2 className="font-medium! tracking-tight text-[#272727]!">
          Core Capabilities of Microsoft Power BI
        </h2>
      </div>

      {/* Grid Features */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
        {USE_CASES_DATA.map((item) => (
          <div key={item.id} className="flex flex-col items-start space-y-4">
            {/* Icon Wrapper */}
            <div className="w-10 h-10 flex items-center justify-center bg-white rounded-lg shadow-sm border border-gray-100 p-2">
              <img 
                src={item.icon} 
                alt={`${item.title} icon`} 
                className="w-full h-full object-contain"
              />
            </div>

            {/* Title with left accent border */}
            <div className="border-l-2 border-[#54B2D3] pl-3">
              <h3 className="text-base lg:text-xl font-medium leading-snug text-[#212121]">
                {item.title}
              </h3>
            </div>

            {/* Description */}
            <p className="text-sm lg:text-base leading-relaxed text-[#2B2B2B] font-normal pl-3">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default UseCases;