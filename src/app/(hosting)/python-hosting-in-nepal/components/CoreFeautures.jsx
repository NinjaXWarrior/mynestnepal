"use client";

import React from "react";
import Image from "next/image";
import FeatureCarousel from "@/components/reusables/FeatureCarousal";

// Localized content object containing the features data
const CORE_FEATURES_DATA = {
  title: "Core Features and Performance",
  subtitle: "Get the flexible resources and tools needed to run your custom scripts.",
  bgImage: "/images/optimized/home/blue_frame.png",
  features: [
    {
      icon: "/revamp/corefeatures/free-ssl-certificate.svg",
      title: "Free SSL Certificate",
      description: "Protect your Python applications with free SSL certificates that encrypt data and build user trust."
    },
    {
      icon: "/revamp/corefeatures/uptime-guarantee.svg",
      title: "99.99% Uptime",
      description: "Enjoy reliable hosting with a 99.99% uptime guarantee that keeps your applications accessible."
    },
    {
      icon: "/revamp/corefeatures/unlimited-bandwidth.svg",
      title: "Unlimited Bandwidth",
      description: "Handle growing traffic without worrying about bandwidth limits or unexpected restrictions."
    },
    {
      icon: "/revamp/corefeatures/wordpress.svg",
      title: "Managed WordPress",
      description: "Manage your WordPress websites with automatic updates, security monitoring, and optimized performance."
    },
    {
      icon: "/revamp/corefeatures/whm-and-cpanel.svg",
      title: "WHM and cPanel",
      description: "Easily manage hosting accounts, databases, domains, and emails with intuitive control panels."
    },
    {
      icon: "/revamp/corefeatures/fast-storage.svg",
      title: "NVMe SSD Storage",
      description: "Experience faster loading speeds and better application performance with advanced NVMe SSD storage."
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