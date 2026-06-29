import React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const NavLinks = React.memo(({
  desktopNavTextClassName,
  desktopNavHoverClassName,
  updatePreviousOrder,
  handleNavbarContentState,
  setCurrentOrder,
  mainLinksRef,
  activeKey,
  isMenuOpen
}) => {
  const links = [
    { label: "Domains", key: "domain", order: 1 },
    { label: "Servers & Hosting", key: "hosting", order: 2 },
    { label: "Email & Cloud", key: "cloud", order: 3 }
  ];

  return (
    <div
      className="mr-auto hidden lg:flex  relative  max-w-max gap-1 xl:gap-2"
      ref={mainLinksRef}
    >
      {links.map(({ label, key, order }) => {
        const isActive = activeKey === key;
        return (
          <div
            key={key}
            className={cn(
              "w-max font-medium flex gap-1.5 xl:gap-2 items-center cursor-pointer px-3 py-1.5 rounded-lg transition-all duration-200",
              desktopNavTextClassName,
              desktopNavHoverClassName,
              isActive
                ? "bg-white! text-[#353535]! shadow-sm"
                : isMenuOpen
                  ? "text-white! "
                  : ""
            )}
            onClick={() => {
              updatePreviousOrder();
              handleNavbarContentState(key);
              setCurrentOrder(order);
            }}
          >
            {label}
            <ChevronDown
              className={cn(
                "size-4 transition-transform duration-200",
                isActive && "rotate-180"
              )}
            />
          </div>
        );
      })}
    </div>
  );
});

NavLinks.displayName = "NavLinks";

export default NavLinks;
