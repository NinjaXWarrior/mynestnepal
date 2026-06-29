import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";
import DomainMenu from "./DomainMenu";
import HostingMenu from "./HostingMenu";
import CloudMenu from "./CloudMenu";

const MegaMenu = React.memo(({
  visible,
  megamenuRef,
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
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return createPortal(
    <>
      <AnimatePresence>
        {visible && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/55 backdrop-blur-[3px] z-40"
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {visible && (
          <motion.div
            ref={megamenuRef}
            initial={{ y: "-100vh" }}
            animate={{ y: 0 }}
            exit={{ y: "-100vh" }}
            transition={{ duration: 0.5, origin: 1 }}
            className="absolute top-20 left-0 w-full mt-8 z-50"
          >
            <div
              className={cn(
                " px-0! mx-10 border-[0.75px] rounded-xl overflow-hidden py-5",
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
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>,
    document.body
  );
});

MegaMenu.displayName = "MegaMenu";

export default MegaMenu;
