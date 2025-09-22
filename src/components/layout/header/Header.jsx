"use client";

import { dmsansfont } from "@/components/font/dmsans";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";

function Header() {
  // const [navbarContentState, setNavbarContentState] = useState(false);

  const [isActive, setIsActive] = useState(false);
  const [isBannerVisible, setIsBannerVisible] = useState(true);

  const handleBannerClose = () => {
    setIsBannerVisible(false);
  };
  const handleClick = () => {
    setIsActive((current) => !current);
  };

  // useEffect(() => {
  //   const navBox = document.getElementById("nav-menu-content");
  //   const body = document.querySelector("body");

  //   if (navbarContentState) {
  //     body.classList.add("overflow-hidden");
  //   } else {
  //     body.classList.remove("overflow-hidden");
  //   }
  // }, [navbarContentState]);

  const pathname = usePathname();

  const navbarIconMap = {
    "/zoho/": {
      src: "/images/optimized/header/zohowp.png",
      alt: "Zoho authorized partner Nest Nepal",
      width: 226,
      height: 226,
    },
    "/zoho-mail/": {
      src: "/images/optimized/header/zohowp.png",
      alt: "Zoho authorized partner Nest Nepal",
      width: 226,
      height: 226,
    },
    "/zoho-crm/": {
      src: "/images/optimized/header/zohowp.png",
      alt: "Zoho authorized partner Nest Nepal",
      width: 226,
      height: 226,
    },
    "/zoho-bigin/": {
      src: "/images/optimized/header/zohowp.png",
      alt: "Zoho authorized partner Nest Nepal",
      width: 226,
      height: 226,
    },
    "/microsoft-office-365/": {
      src: "/images/optimized/header/microsoft.png",
      alt: "Google Workspace with nest nepal",
      width: 200,
      height: 200,
    },
    "/microsoft-office-ltsc/": {
      src: "/images/optimized/header/microsoft.png",
      alt: "Google Workspace with nest nepal",
      width: 200,
      height: 200,
    },
    "/microsoft-copilot-in-nepal/": {
      src: "/images/optimized/header/microsoft.png",
      alt: "Google Workspace with nest nepal",
      width: 200,
      height: 200,
    },
    "/microsoft-azure/": {
      src: "/images/optimized/header/microsoft.png",
      alt: "Google Workspace with nest nepal",
      width: 200,
      height: 200,
    },
    "/microsoft-power-bi-in-nepal/": {
      src: "/images/optimized/header/microsoft.png",
      alt: "Google Workspace with nest nepal",
      width: 200,
      height: 200,
    },
    "/microsoft-defender-in-nepal/": {
      src: "/images/optimized/header/microsoft.png",
      alt: "Google Workspace with nest nepal",
      width: 200,
      height: 200,
    },
    "/g-suite/": {
      src: "/images/optimized/header/gcc.png",
      alt: "Google Workspace with nest nepal",
      width: 226,
      height: 226,
    },
    "/google-cloud/": {
      src: "/images/optimized/header/gcc.png",
      alt: "Google Workspace with nest nepal",
      width: 226,
      height: 226,
    },
    "/zoom/": {
      src: "/images/optimized/header/zoom.png",
      alt: "Google Workspace with nest nepal",
      width: 226,
      height: 226,
    },
    "/adobe/": {
      src: "/images/optimized/header/adobe.png",
      alt: "Google Workspace with nest nepal",
      width: 152,
      height: 152,
    },
    "/visual-studio/": {
      src: "/images/optimized/header/microsoft.png",
      alt: "Google Workspace with nest nepal",
      width: 200,
      height: 200,
    },
    "/nord-vpn-in-nepal/": {
      src: "/images/optimized/nord-vpn/newnordlogo.png",
      alt: "Google Workspace with nest nepal",
      width: 200,
      height: 200,
    },
    default: {
      src: "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
      alt: "Nest Nepal Logo",
      width: 191,
      height: 25,
    },
  };

  return (
    <>
      {/* delete below */}
      {isBannerVisible && (
        <div className="bg-gradient-to-r from-[#0A59BF] to-[#2D89FF] flex justify-between items-center relative z-[0]">
          <div className="container h-[70px] lg:h-[65px] flex items-center xl:justify-center mx-auto">
            <div className="hidden xl:block absolute left-0">
              <Image
                src="/images/optimized/dashain/left.png"
                alt="Banner"
                width={260}
                height={200}
                className="object-contain"
              />
            </div>
            <div
              className={
                "relative font-bold text-sm md:text-base xl:text-lg leading-5 lg:leading-[100%] text-white " +
                dmsansfont
              }
            >
              {/* <div className="absolute -top-4 -left-9">
                <Image
                  src="/images/optimized/dashain/newtika.png"
                  alt="Banner"
                  width={57}
                  height={40}
                />
              </div> */}
              Dakshinas, Diyos & Digital Blessings: Exclusive Discounts On
              Hosting!
            </div>
            <div className="hidden lg:block absolute bottom-0 right-0 z-[-1]">
              <Image
                src="/images/optimized/dashain/right.png"
                alt="Banner"
                width={300}
                height={200}
                className="object-contain"
              />
            </div>
            <div className="block lg:hidden absolute bottom-0 right-0 z-[-1]">
              <Image
                src="/images/optimized/dashain/right1.png"
                alt="Banner"
                width={150}
                height={200}
                className="object-contain"
              />
            </div>
            {/* Close button */}
            {/* <button
              onClick={handleBannerClose}
              className="absolute top-0 right-2 text-red-700 hover:text-gray-200 transition-colors z-10"
              aria-label="Close banner"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={4}
                stroke="currentColor"
                className="w-5 h-5 md:w-6 md:h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button> */}
          </div>
        </div>
      )}

      <div className="w-full z-[999] py-6 bg-white top-0 header ">
        <header class="container relative">
          <div className="absolute -top-4 -left-0.5 hidden sm:block z-[1]">
            <Image
              src="/images/optimized/dashain/tika.png"
              alt="tika"
              height={49}
              width={45}
            />
          </div>
          {/* delete above  */}
          <div class="flex items-center gap-4 sm:gap-12 mx-auto relative">
            <Link href="/">
              <Image
                src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/4c2f68d4-02fc-4d38-3a34-e48555ecbb00/public"
                width={50}
                height={10}
                alt="Nest Nepal Logo sm"
                class="sm:hidden cursor-pointer"
                priority
              />
              {navbarIconMap[pathname] ? (
                <Image
                  src={navbarIconMap[pathname].src}
                  alt={navbarIconMap[pathname].alt}
                  width={navbarIconMap[pathname].width}
                  height={navbarIconMap[pathname].height}
                  class="hidden sm:block cursor-pointer"
                />
              ) : (
                <Image
                  src={navbarIconMap.default.src}
                  alt={navbarIconMap.default.alt}
                  width={navbarIconMap.default.width}
                  height={navbarIconMap.default.height}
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

            <MobileNav isActive={isActive} handleClick={handleClick} />
            <DesktopNav />
          </div>
        </header>
      </div>
    </>
  );
}

export default Header;
