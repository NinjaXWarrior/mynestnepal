"use client";

import React from "react";
import Image from "next/image";
import FeatureCarousel from "@/components/reusables/FeatureCarousal";

// Localized content object containing the features data
const CORE_FEATURES_DATA = {
  title: "Core Features and Performance",
  subtitle: "Get the shared resources and tools needed to run your customer accounts",
  bgImage: "/images/optimized/home/blue_frame.png",
  features: [
    {
      icon: "/revamp/corefeatures/white-label.svg",
      title: "White Label Branding",
      description: "Launch your hosting business under your own brand with private nameservers and fully customized client control panels."
    },
    {
      icon: "/revamp/corefeatures/uptime-guarantee.svg",
      title: "99.99% Uptime",
      description: "Keep all client websites online at all times with reliable infrastructure, active monitoring, and a 99.99% uptime guarantee."
    },
    {
      icon: "/revamp/corefeatures/free-ssl-certificate.svg",
      title: "Free SSL Certificate",
      description: "Secure every client website automatically with free Let's Encrypt SSL certificates to protect critical user data online."
    },
    {
      icon: "/revamp/corefeatures/cagefs-protection.svg",
      title: "CageFS Protection",
      description: "Isolate each web hosting account in a secure environment to completely prevent unauthorized access and malware threats."
    },
    {
      icon: "/revamp/corefeatures/whm-and-cpanel.svg",
      title: "WHM and cPanel",
      description: "Easily manage client accounts, allocate server resources, and organize hosting operations via WHM and cPanel software."
    },
    {
      icon: "/revamp/corefeatures/cloudlinux.svg",
      title: "CloudLinux OS",
      description: "Ensure consistent server performance by isolating resources and preventing individual accounts from harming other users."
    }
  ]
};

const renderTitle = (title) =>
  title.split("\n").map((line, idx) => (idx === 0 ? line : [<br key={idx} />, line]));

const CoreFeautures = ({ DATA = CORE_FEATURES_DATA }) => {
  const featuresData = {
    title: <>{renderTitle(DATA.title)}</>,
    subtitle: DATA.subtitle,
    bgImage: DATA.bgImage,
    features: DATA.features.map((f, idx) => ({
      ...f,
      icon: (
        <Image
          key={idx} // Fixed: Added unique key prop to eliminate the React iterator warning
          src={f.icon}
          alt={f.title}
          width={28}
          height={28}
          className="h-7 w-7 object-contain brightness-0 invert"
          priority={idx < 2}
        />
      ),
    })),
  };

  return (
    <div>
      <FeatureCarousel {...featuresData} />
    </div>
  );
};

export default CoreFeautures;