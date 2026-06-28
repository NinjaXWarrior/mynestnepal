"use client";

import React from "react";
import Image from "next/image";
import FeatureCarousel from "@/components/reusables/FeatureCarousal";

// Localized content object containing the features data
const CORE_FEATURES_DATA = {
  title: "Core Features and Benefits",
  subtitle: "Get the isolated resources and tools needed to run your backend systems",
  bgImage: "/images/optimized/home/blue_frame.png",
  features: [
    {
      icon: "/revamp/corefeatures/full-root-ssh.svg",
      title: "Full Root SSH & Administrative Access",
      description: "Manage your custom server.xml files, restart Tomcat daemons instantly, and set up production WAR packages via command line."
    },
    {
      icon: "/revamp/corefeatures/network-ip.svg",
      title: "Dedicated Network IP",
      description: "Protect your digital identity and improve mail delivery using a unique, isolated IP address assigned to your server."
    },
    {
      icon: "/revamp/corefeatures/resource-allocation.svg",
      title: "Isolated Resource Allocation",
      description: "Secure your processing power with dedicated RAM and CPU cores that remain unaffected by any other website workloads."
    },
    {
      icon: "/revamp/corefeatures/custom-environment.svg",
      title: "Custom Environment Configurations",
      description: "Flexibly configure your JAVA_HOME paths, adjust custom heap sizes (Xms/Xmx), and switch between JDK versions in a few clicks."
    },
    {
      icon: "/revamp/corefeatures/isolated-folder.svg",
      title: "Isolated File Directories",
      description: "Keep your sensitive app scripts and user databases locked safely inside private, restricted storage directory loops"
    },
    {
      icon: "/revamp/corefeatures/fast-storage.svg",
      title: "High-Speed NVMe Storage",
      description: "Experience significantly faster data loading speeds and peak Java app performance with our modern SSD storage drives."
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