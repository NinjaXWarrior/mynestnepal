import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";
import DomainMenu from "./DomainMenu";
import HostingMenu from "./HostingMenu";
import CloudMenu from "./CloudMenu";

const MegaMenu = React.memo(({ 
  visible,
  megamenuRef,
  // offerBarHeight,
  currentDropdownBg,
  currentDropdownBorder,
  isDomainOpen,
  isHostingOpen,
  isCloudOpen,
  buttonRef,
  previousOrder,
  handleNavbarContentState,
  currentDropdownDescColor,
  currentDropdownHoverBorder
}) => {
  return createPortal(
    <AnimatePresence>
      {visible && (
        <motion.div
          ref={megamenuRef}
          initial={{ y: "-100vh" }}
          animate={{ y: 0 }}
          exit={{ y: "-100vh" }}
          transition={{ duration: 0.5, origin: 1 }}
          // style={{ top: `${65}px` }}
          className={cn(
            "absolute border-b-0 top-19 2xl:top-18 min-[1800px]:top-19!  border-[0.75px] border-x-0 border-b-gray-300  left-0 mt-8 w-full h-auto py-5 z-20",
            currentDropdownBg,
            currentDropdownBorder
          )}
        >
          {isDomainOpen && (
            <DomainMenu
              buttonRef={buttonRef}
              previousOrder={previousOrder}
              handleNavbarContentState={handleNavbarContentState}
              descColor={currentDropdownDescColor}
              hoverBorderColor={currentDropdownHoverBorder}
            />
          )}
          {isHostingOpen && (
            <HostingMenu
              buttonRef={buttonRef}
              previousOrder={previousOrder}
              handleNavbarContentState={handleNavbarContentState}
              descColor={currentDropdownDescColor}
              hoverBorderColor={currentDropdownHoverBorder}
            />
          )}
          {isCloudOpen && (
            <CloudMenu
              buttonRef={buttonRef}
              previousOrder={previousOrder}
              handleNavbarContentState={handleNavbarContentState}
              descColor={currentDropdownDescColor}
              hoverBorderColor={currentDropdownHoverBorder}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
});

MegaMenu.displayName = "MegaMenu";

export default MegaMenu;
