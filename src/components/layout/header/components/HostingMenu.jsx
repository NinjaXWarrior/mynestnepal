import React from "react";
import { motion } from "framer-motion";
import MenuSection from "./MenuSection";
import { hostingMenuData } from "../config/navData";
import { cn } from "@/lib/utils";

const HostingMenu = React.memo(({ 
  buttonRef, 
  previousOrder, 
  handleNavbarContentState,
  descColor,
  hoverBorderColor 
}) => {
  return (
    <motion.div
      key="hosting"
      initial={
        buttonRef.current
          ? previousOrder >= 2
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
      <div className="grid grid-cols-4 container mx-auto justify-between items-start">
        {hostingMenuData.sections.map((section, idx) => {
          // Add custom styling for section titles
          const sectionWithStyles = {
            ...section,
            customStyles: cn(
              "text-[13px] text-[#5870E1] font-medium mb-4 px-3 py-1 rounded-md bg-[#F2F5FF] border border-[#BECAFF] w-fit"
            )
          };
          
          return (
            <MenuSection
              key={idx}
              section={sectionWithStyles}
              handleNavbarContentState={handleNavbarContentState}
              descColor={descColor}
              hoverBorderColor={hoverBorderColor}
            />
          );
        })}
      </div>
    </motion.div>
  );
});

HostingMenu.displayName = "HostingMenu";

export default HostingMenu;
