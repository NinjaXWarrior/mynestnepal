"use client";

import React from "react";
import Image from "next/image";
import FeatureCarousel from "@/components/reusables/FeatureCarousal";

const CORE_FEATURES_DATA = {
  title: "Core Features and Performance",
  subtitle: "Get the responsive resources and tools needed to run your real-time apps.",
  bgImage: "/images/optimized/home/blue_frame.png",
  features: [
    {
      icon: "/revamp/corefeatures/free-ssl-certificate.svg",
      title: "Free SSL Certificate",
      description: "Protect user data and secure every connection with a free SSL certificate included with all Node.js hosting plans."
    },
    {
      icon: "/revamp/corefeatures/uptime-guarantee.svg",
      title: "99.99% Uptime",
      description: "Reliable infrastructure ensures your applications remain online and accessible with minimal interruptions throughout the year."
    },
    {
      icon: "/revamp/corefeatures/unlimited-bandwidth.svg",
      title: "Unlimited Bandwidth",
      description: "Handle growing traffic and application requests without worrying about bandwidth restrictions or unexpected limits."
    },
    {
      icon: "/revamp/corefeatures/backup.svg",
      title: "Weekly & Daily Backups",
      description: "Regular backups help safeguard your files and databases while making recovery simple whenever needed."
    },
    {
      icon: "/revamp/corefeatures/whm-and-cpanel.svg",
      title: "WHM and cPanel",
      description: "Manage applications, domains, databases, emails, and hosting resources through an accessible control panel."
    },
    {
      icon: "/revamp/corefeatures/fast-storage.svg",
      title: "NVMe SSD Storage",
      description: "Experience significantly faster data access, quicker loading times, and improved overall application performance."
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