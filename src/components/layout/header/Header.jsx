"use client";

import CommonLinks from "./CommonLinks";
import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";
import { useRef, useState } from "react";
import Link from "next/link";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import DesktopNavNew from "./DesktopNavNew";

function Header() {
  const [navbarContentState, setNavbarContentState] = useState(false);

  const [isActive, setIsActive] = useState(false);

  const handleClick = (event) => {
    setIsActive((current) => !current);
  };

  useEffect(() => {
    const navBox = document.getElementById("nav-menu-content");
    const body = document.querySelector("body");

    if (navbarContentState) {
      body.classList.add("overflow-hidden");
    } else {
      body.classList.remove("overflow-hidden");
    }
  }, [navbarContentState]);

  const pathname = usePathname();

  return (
    <div className="w-full z-[999] py-6 bg-white top-0 shadow-md header">
      <header class="container">
        <div class="flex items-center gap-4 sm:gap-12 mx-auto">
          <Link href="/">
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/4c2f68d4-02fc-4d38-3a34-e48555ecbb00/public"
              width="50px"
              alt="Nest Nepal Logo sm"
              class="sm:hidden cursor-pointer"
            />
            {pathname === "/zoho/" ? (
              <Image
                src="/images/other/zoho_logo.png"
                width={256}
                height={256}
                class="hidden sm:block cursor-pointer"
              />
            ) : pathname === "/microsoft-office-365/" ? (
              <Image
                src="/images/other/office_logo.png"
                width={256}
                height={256}
                class="hidden sm:block cursor-pointer"
              />
            ) : pathname === "/g-suite/" ? (
              <Image
                src="/images/other/gsuite_logo.png"
                width={256}
                height={256}
                class="hidden sm:block cursor-pointer"
              />
            ) : (
              <img
                src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public"
                alt="Nest Nepal Logo"
                width="191px"
                height="25px"
                class="hidden sm:block cursor-pointer"
              />
            )}
          </Link>

          <svg
            onClick={handleClick}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            class="w-8 h-8 lg:hidden mr-auto"
            id="nav-open-btn"
          >
            <path
              fill-rule="evenodd"
              d="M3 6.75A.75.75 0 013.75 6h16.5a.75.75 0 010 1.5H3.75A.75.75 0 013 6.75zM3 12a.75.75 0 01.75-.75h16.5a.75.75 0 010 1.5H3.75A.75.75 0 013 12zm0 5.25a.75.75 0 01.75-.75h16.5a.75.75 0 010 1.5H3.75a.75.75 0 01-.75-.75z"
              clip-rule="evenodd"
            ></path>
          </svg>

          {/* <NavOverlay /> */}
          <MobileNav isActive={isActive} handleClick={handleClick} />
          {/* <DesktopNav setNavbarContentState={setNavbarContentState} /> */}
          <DesktopNavNew />
          {/* <CommonLinks /> */}
        </div>
      </header>
    </div>
  );
}

export default Header;
