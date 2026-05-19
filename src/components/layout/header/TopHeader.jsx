import Image from "next/image";
import Link from "next/link";
import React from "react";

const TopHeader = ({ bgColor = "#EAEAEA" }) => {
  const socialLinks = [
    {
      title: "Facebook",
      icon: "/images/socials/facebook.png",
      href: "https://www.facebook.com/nestnepalofficial",
    },
    {
      title: "LinkedIn",
      icon: "/images/socials/linked.png",
      href: "https://www.linkedin.com/company/nestnepalofficial",
    },
    {
      title: "Instagram",
      icon: "/images/socials/instagram.png",
      href: "https://www.instagram.com/nestnepal",
    },
    {
      title: "Tiktok",
      icon: "/images/socials/tiktok.png",
      href: "https://www.tiktok.com/@nestnepalofficial",
    },
  ];

  return (
    <div className=" relative z-[40]" style={{ backgroundColor: bgColor }}>
      <div className="consistent flex justify-between py-2.5 md:py-2">

        <div className="flex gap-[11px] md:gap-3 items-center">
          {socialLinks.map((link) => (
            <Link
              key={link.title}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                height={16}
                width={16}
                src={link.icon}
                alt={link.title}
                className="w-[16px] h-[16px] object-contain"
              />
            </Link>
          ))}
        </div>

        <div className="flex gap-5 items-center">
          <span className="flex gap-1  items-center">
            <Image
              height={16}
              width={16}
              src="/images/flags/nepal.png"
              alt="Nepal flag"
              className="size-[15px] md:size-[16px] object-contain rounded-sm mb-0.5"
            />
            <select className="outline-none bg-transparent font-[600] text-[14px]">
              <option>NP</option>
            </select>
          </span>

          <span className="flex gap-2 md:gap-3 items-center">
            <Image
              height={14}
              width={14}
              src="/images/phone.png"
              alt="phone"
              className="w-[14px] h-[14px] object-contain"
            />
            <Link href="tel:+9779815111199">
              <p className=" text-[12.5px] md:text-[13px] font-[500] cursor-pointer">+977-9815111199</p>
            </Link>
          </span>
        </div>

      </div>
    </div>
  );
};

export default TopHeader;