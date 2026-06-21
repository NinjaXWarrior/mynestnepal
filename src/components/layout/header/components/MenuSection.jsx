import React from "react";
import Image from "next/image";
import NavItem from "../NavItem";
import { cn } from "@/lib/utils";

const MenuSection = React.memo(({ 
  section, 
  handleNavbarContentState, 
  descColor, 
  hoverBorderColor 
}) => {
  return (
    <div>
      <p className={cn(
        "text-[14px] rounded-md w-fit py-1 bg-indigo-50 font-medium mb-4 px-3 border border-indigo-300 text-indigo-400",
        section.customStyles
      )}>
        {section.title}
      </p>

      <ul className="space-y-2">
        {section.items.map((item, idx) => (
          <li key={idx} className="text-sm menu-bold">
            <NavItem
              menuName={item.name}
              menuDesc={item.desc}
              href={item.href}
              handleNavbarContentState={handleNavbarContentState}
              descColor={descColor}
              hoverBorderColor={hoverBorderColor}
            >
              <div className={cn("h-[40px] flex justify-center items-center w-[40px]", item.iconClass)}>
                <Image
                  src={item.icon}
                  width={item.iconSize?.w || 40}
                  height={item.iconSize?.h || 40}
                  alt={item.name}
                />
              </div>
            </NavItem>
          </li>
        ))}
      </ul>

      {section.subsection && (
        <>
          <p className="text-[14px] text-gray-500 font-medium pt-4 mb-4 px-5">
            {section.subsection.title}
          </p>
          <ul className="space-y-2">
            {section.subsection.items.map((item, idx) => (
              <li key={idx} className="text-sm menu-bold">
                <NavItem
                  menuName={item.name}
                  menuDesc={item.desc}
                  href={item.href}
                  handleNavbarContentState={handleNavbarContentState}
                  descColor={descColor}
                  hoverBorderColor={hoverBorderColor}
                >
                  <div className="h-[40px] w-[40px]">
                    <Image
                      src={item.icon}
                      width={item.iconSize?.w || 32}
                      height={item.iconSize?.h || 32}
                      alt={item.name}
                    />
                  </div>
                </NavItem>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
});

MenuSection.displayName = "MenuSection";

export default MenuSection;
