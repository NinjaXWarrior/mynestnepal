import React from "react";
import Link from "next/link";

const NavItem = React.memo(({
  href,
  menuName,
  menuDesc,
  handleNavbarContentState,
  children,
  descColor = "",
  hoverBorderColor = "hover:border-[#BECAFF]",
}) => {
  return (
    <Link href={href} onClick={() => handleNavbarContentState("child")}>
      <button
        type="button"
        className={
          "mr-2 inline-flex w-[90%] h-fit items-start rounded-xl p-3 text-center hover:bg-[rgba(242,245,255,0.5)] border border-transparent cursor-pointer " +
          hoverBorderColor
        }
      >
        <div
          type="button"
          className="mr-4 inline-flex items-center rounded-lg text-sm font-medium text-white"
        >
          <div className="bg-[#ECF0FE] size-12 flex items-center justify-center rounded-lg">
            {children}
          </div>
        </div>
        <div className="flex flex-col items-start justify-start gap-[2px]">
          <h3 className="text-left  font-semibold tracking-wide">{menuName}</h3>
          <p className={"text-left text-[12px] tracking-wide opacity-75"}>
            {menuDesc}
          </p>
        </div>
      </button>
    </Link>
  );
});

NavItem.displayName = "NavItem";

export default NavItem;
