import { poppinsfont } from "@/components/font/poppins";
import Link from "next/link";
import React from "react";

const NavItem = ({
  href,
  menuName,
  menuDesc,
  handleNavbarContentState,
  children,
}) => {
  return (
    <Link href={href} onClick={() => handleNavbarContentState("child")}>
      <button
        type="button"
        className={
          "mr-2 inline-flex w-[90%] h-fit items-start rounded-xl p-3 text-center hover:bg-[rgba(242,245,255,0.5)] border border-transparent hover:border-[#BECAFF] cursor-pointer " +
          poppinsfont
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
          <div className="text-left">{menuName}</div>
          <div className="text-left text-[12px] text-gray-500 font-[400]">
            {menuDesc}
          </div>
        </div>
      </button>
    </Link>
  );
};

export default NavItem;
