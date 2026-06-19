// components/reusables/universal/PlanTabs.tsx
import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { BillingToggle } from "./BillingToggle";

export const PlanTabs = ({
  tabs,
  defaultActive = 0,
  className,
  tabsClassName,
  billingToggleClassName
}) => {
  const [activeIndex, setActiveIndex] = useState(defaultActive);

  return (
    <div className={cn("w-full ", className)}>
      <div className="flex flex-col-reverse  md:flex-row justify-between items-center ">
        {/* Tab Buttons */}
      <div className="flex  items-center  translate-y-5 pb-4 bg-white rounded-t-2xl p-2">
        {tabs.map((tab, idx) => (
          <button
            key={idx}
            onClick={() => setActiveIndex(idx)}
            className={cn(
              "px-2 sm:px-4 py-3.5  rounded-t-2xl flex items-center gap-2 transition-all duration-200",
              activeIndex === idx
                ? `bg-[#0067FF] text-white ${tabsClassName}`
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
        <BillingToggle buttonClassName={billingToggleClassName}/>
      </div>

      {/* Tab Content */}
      <div role="tabpanel" className="w-full bg-white rounded-2xl rounded-tl-none relative z-10">
        {tabs[activeIndex]?.content}
      </div>
    </div>
  );
};