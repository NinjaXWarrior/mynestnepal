import React from "react";
import { motion } from "framer-motion";
import MenuBanner from "@/components/reusables/header/MenuBanner";
import MenuSection from "./MenuSection";
import { domainMenuData } from "../config/navData";
import { DomainBannerSVG } from "./SVGIcons";

const DomainMenu = React.memo(({ 
  buttonRef, 
  previousOrder, 
  handleNavbarContentState,
  descColor,
  hoverBorderColor 
}) => {
  return (
    <motion.div
      key="domain"
      initial={
        buttonRef.current
          ? previousOrder > 1
            ? { x: "-100vw" }
            : { x: "100vw" }
          : { y: "-100vh" }
      }
      animate={buttonRef.current ? { x: 0 } : { y: 0 }}
      transition={
        buttonRef.current
          ? { duration: 0.25, origin: 1 }
          : { duration: 0.5, origin: 1 }
      }
    >
      <div className="grid grid-cols-4 container mx-auto w-full justify-between items-start">
        {domainMenuData.sections.map((section, idx) => (
          <MenuSection
            key={idx}
            section={section}
            handleNavbarContentState={handleNavbarContentState}
            descColor={descColor}
            hoverBorderColor={hoverBorderColor}
          />
        ))}
        
        <div></div>

        <div className="space-y-4">
          <MenuBanner
            title={domainMenuData.banner.title}
            des={domainMenuData.banner.description}
          >
            <DomainBannerSVG />
          </MenuBanner>
        </div>
      </div>
    </motion.div>
  );
});

DomainMenu.displayName = "DomainMenu";

export default DomainMenu;
