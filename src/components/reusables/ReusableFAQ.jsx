"use client";
import { useState } from "react";
import { cn } from "@/lib/utils";
import Accordion from "./faq/Accordion";
import SectionBackground from "./faq/SectionBackground";
import Tabs from "./faq/Tabs";

const AccordionSection = ({
  badge = "Solutions",
  title = "Here's a list of features that Bigin offers for your business:",
  description = "This is a best description for the accordion section. It can be used to provide additional context or information about the content below.",
  tabsData = [],
  background,
  activeBarColor = "#4580FF",
  badgeClassName = "",
  className = "",
  textColor = "text-black",
  imageBg,
  minHeight = "lg:min-h-[500px]",
  tabBorder,
}) => {
  const [activeTab, setActiveTab] = useState(0);
  const hasTabs = tabsData.length > 1;

  return (
    <section className={cn("relative container sm:mx-auto rounded-none! sm:rounded-[30px]! my-12 overflow-hidden", textColor, className)}>
      {background && <SectionBackground background={background} />}

      <div className={cn("relative z-30", background && "p-4 py-12 sm:py-8 lg:py-12 md:pb-16")}>
        <div className="pb-10 ">
          {badge && (
            <span className={cn("bg-white/20 px-4 py-1.5 rounded-full text-sm font-medium tracking-wide shadow-sm", badgeClassName, textColor)}>
              {badge}
            </span>
          )}
          <h2 className={cn("mt-6 lg:leading-tight font-semibold! text-2xl lg:text-4xl tracking-tight", textColor)}>{title}</h2>
          {description && <p className="mt-2 text-sm opacity-80 max-w-2xl">{description}</p>}
        </div>

        {hasTabs && (
          <Tabs tabs={tabsData} activeTab={activeTab} onTabChange={setActiveTab} activeBarColor={activeBarColor} />
        )}

        {tabsData.length > 0 && (
          <Accordion
            key={activeTab}
            accordionData={tabsData[activeTab].accordion}
            activeBarColor={activeBarColor}
            textColor={textColor}
            imageBg={imageBg}
            tabBorder={tabBorder}
            minHeight={minHeight}
          />
        )}
      </div>
    </section>
  );
};

export default AccordionSection;
