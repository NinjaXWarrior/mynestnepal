import React from "react";
import { motion } from "framer-motion";
import MenuSection from "./MenuSection";
import { cloudMenuData } from "../config/navData";
import { cn } from "@/lib/utils";

const CloudMenu = React.memo(({ 
  buttonRef, 
  previousOrder, 
  handleNavbarContentState,
  descColor,
  hoverBorderColor 
}) => {
  return (
    <motion.div
      key="cloud"
      initial={
        buttonRef.current
          ? previousOrder >= 3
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
      <div className="grid grid-cols-4 items-start container justify-between mx-auto">
        {cloudMenuData.sections.map((section, idx) => {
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

CloudMenu.displayName = "CloudMenu";

export default CloudMenu;
