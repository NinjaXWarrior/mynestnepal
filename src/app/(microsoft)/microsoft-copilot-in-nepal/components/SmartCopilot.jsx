import React from "react";

export default function Solutions() {
  return (
    <section className="relative w-full overflow-hidden bg-[#E7CAAD] to-white py-5 pb-8  sm:px-12  lg:px-20">
      <div className="mx-auto flex container flex-col items-center justify-center gap-12 lg:flex-row md:gap-8 xl:gap-20">
        <div className="relative flex  items-center max-h-125 justify-center w-full md:w-auto">
          <img
            src="/revamp/microsoft/phone.webp"
            alt="Privacy Shield"
            className="w-full  object-contain max-h-125 select-none"
          />
        </div>

        <div className="flex flex-1 flex-col items-start text-left max-w-xl">
          <h2 className="text-3xl font-bold tracking-tight text-[#42413C]! sm:text-4xl md:text-[42px] leading-tight mb-4">
            Smart Mode in Microsoft Copilot
          </h2>
          <p className="text-sm sm:text-xl leading-relaxed text-[#311F10] mb-8 font-medium">
            Designed to adapt to your workflow, Smart Mode delivers quick
            answers for simple tasks and deeper insights when needed.
          </p>
          <a href="#plans">

          <button className="rounded-full bg-[#37482D]  text-[#E7CAAD] font-semibold px-7 py-2.5 text-sm transition-colors duration-200 shadow-sm">
           View Plans
          </button>
          </a>
        </div>

        {/* Right Side: Shield Icon Container */}
      </div>
    </section>
  );
}
