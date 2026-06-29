import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import MenuSection from "./MenuSection";
import { domainMenuData } from "../config/navData";

const domainBadges = [
  { src: "/images/optimized/domains/com.svg",  alt: ".com" },
  { src: "/images/optimized/domains/org.webp", alt: ".org" },
  { src: "/images/optimized/domains/net.png",  alt: ".net" },
  { src: "/images/optimized/domains/in.svg",   alt: ".in"  },
  { src: "/images/optimized/domains/biz.svg",  alt: ".biz" },
];

const DomainMenu = React.memo(({
  buttonRef,
  previousOrder,
  handleNavbarContentState,
  descColor,
  hoverBorderColor
}) => {
  return (
    <motion.div
      key="domain"
      initial={
        buttonRef.current
          ? previousOrder > 1
            ? { x: "-100vw" }
            : { x: "100vw" }
          : { y: "-100vh" }
      }
      animate={buttonRef.current ? { x: 0 } : { y: 0 }}
      transition={
        buttonRef.current
          ? { duration: 0.25, origin: 1 }
          : { duration: 0.5, origin: 1 }
      }
    >
      <div className="grid grid-cols-4 container mx-auto w-full justify-between items-start">
        {domainMenuData.sections.map((section, idx) => (
          <MenuSection
            key={idx}
            section={section}
            handleNavbarContentState={handleNavbarContentState}
            descColor={descColor}
            hoverBorderColor={hoverBorderColor}
          />
        ))}

        {/* <div /> */}

        <div className="col-span-2">
          <div className="rounded-2xl max-w-100 ml-auto bg-linear-to-br from-[#071A6E] via-[#1040C1] to-[#1A5BD4] p-5 flex flex-col gap-4">
            <div className="flex -space-x-3">
              {domainBadges.map(({ src, alt }, i) => (
                <div
                  key={alt}
                  className="w-13 h-13 rounded-full bg-white ring-2 ring-white/30 overflow-hidden flex items-center justify-center shrink-0"
                  style={{ zIndex: domainBadges.length - i }}
                >
                  <Image
                    src={src}
                    width={30}
                    height={30}
                    alt={alt}
                    className="object-contain size-5 w-full h-full"
                  />
                </div>
              ))}
            </div>

            <h3 className="text-white text-2xl! text-[1.05rem] font-bold leading-snug">
              {domainMenuData.banner.title}
            </h3>

            <p className="text-white text-sm font-medium leading-relaxed">
              {domainMenuData.banner.description}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
});

DomainMenu.displayName = "DomainMenu";

export default DomainMenu;
