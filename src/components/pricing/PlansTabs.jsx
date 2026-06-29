// components/reusables/universal/PlanTabs.tsx
import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { BillingToggle } from "./BillingToggle";

export const PlanTabs = ({
  tabs,
  defaultActive = 0,
  activeIndex: controlledIndex,
  onActiveIndexChange,
  className,
  tabsClassName,
  billingToggleClassName,
  showTabs = true,
  headerElement,
  showToggle = true
}) => {
  const [internalIndex, setInternalIndex] = useState(defaultActive);
  const isControlled = controlledIndex !== undefined;
  const activeIndex = isControlled ? controlledIndex : internalIndex;
  const setActiveIndex = (idx) => {
    if (!isControlled) setInternalIndex(idx);
    onActiveIndexChange?.(idx);
  };

  return (
    <div className={cn("w-full ", className)}>
      <div className={cn("flex flex-col-reverse  md:flex-row justify-between items-center ",
        !showTabs && "mb-4"
      )}>
        {/* Tab Buttons */}
        {
          showTabs ? (
            <div className={cn("flex  items-center gap-2    pb-4 bg-white rounded-t-3xl p-4!",
              showTabs && " translate-y-3 "
            )}>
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
          ) :
            <>
              {headerElement}
            </>
        }
        {showToggle && <BillingToggle buttonClassName={billingToggleClassName} />}
      </div>

      {/* Tab Content */}
      <div role="tabpanel" className={
        cn("w-full bg-white rounded-2xl pt-4 relative z-10 ",
          showTabs && " rounded-tl-none ",
        )
      }>
        {tabs[activeIndex]?.content}
      </div>
    </div>
  );
};