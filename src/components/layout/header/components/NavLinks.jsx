import React from "react";
import { ChevronDown } from "lucide-react";

const NavLinks = React.memo(({ 
  desktopNavTextClassName,
  desktopNavHoverClassName,
  updatePreviousOrder,
  handleNavbarContentState,
  setCurrentOrder,
  mainLinksRef
}) => {
  const links = [
    { label: "Domains", key: "domain", order: 1 },
    { label: "Servers & Hosting", key: "hosting", order: 2 },
    { label: "Email & Cloud", key: "cloud", order: 3 }
  ];

  return (
    <div
      className="mr-auto hidden lg:flex max-w-max gap-4 xl:gap-5"
      ref={mainLinksRef}
    >
      {links.map(({ label, key, order }) => (
        <div
          key={key}
          className={
            "w-max font-medium flex gap-1.5 xl:gap-2 items-center cursor-pointer " +
            desktopNavTextClassName +
            " " +
            desktopNavHoverClassName
          }
          onClick={() => {
            updatePreviousOrder();
            handleNavbarContentState(key);
            setCurrentOrder(order);
          }}
        >
          {label}
          <ChevronDown className=" size-[1rem]" />
        </div>
      ))}
    </div>
  );
});

NavLinks.displayName = "NavLinks";

export default NavLinks;
