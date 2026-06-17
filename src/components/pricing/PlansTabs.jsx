// components/reusables/universal/PlanTabs.tsx
import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { BillingToggle } from "./BillingToggle";

export const PlanTabs = ({
  tabs,
  defaultActive = 0,
  className,
}) => {
  const [activeIndex, setActiveIndex] = useState(defaultActive);

  return (
    <div className={cn("w-full ", className)}>
      <div className="flex justify-between items-center ">
        {/* Tab Buttons */}
      <div className="flex flex-wrap items-center  translate-y-5  bg-white rounded-t-2xl p-2">
        {tabs.map((tab, idx) => (
          <button
            key={idx}
            onClick={() => setActiveIndex(idx)}
            className={cn(
              "px-4 py-3.5 pb-6 rounded-t-2xl flex items-center gap-2 transition-all duration-200",
              activeIndex === idx
                ? "bg-[#0067FF] text-white"
                : "hover:bg-gray-100"
            )}
            aria-selected={activeIndex === idx}
            role="tab"
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}

      </div>
        <BillingToggle />
      </div>

      {/* Tab Content */}
      <div role="tabpanel" className="w-full relative z-10">
        {tabs[activeIndex]?.content}
      </div>
    </div>
  );
};