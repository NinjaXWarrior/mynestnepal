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
  offerBarHeight,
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
          style={{ top: `${65 + offerBarHeight}px` }}
          className={cn(
            "absolute border-b-0 border-[0.75px] border-x-0 border-b-gray-300 shadow left-0 mt-[2rem] w-full h-auto py-5 z-20",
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
