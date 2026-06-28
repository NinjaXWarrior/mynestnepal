"use client";

import React from "react";
import Image from "next/image";
import FeatureCarousel from "@/components/reusables/FeatureCarousal";

// Localized content object containing the features data
const CORE_FEATURES_DATA = {
  title: "Core Cloud Features and Performance",
  subtitle: "Get the adjustable resources and tools needed to run your digital platforms.",
  bgImage: "/images/optimized/home/blue_frame.png",
  features: [
    {
      icon: "/revamp/corefeatures/flexible-resource.svg",
      title: "Flexible Resource Scaling",
      description: "Increase resources whenever your website or application requires more power. Scale effortlessly as your traffic grows without rebuilding your hosting environment."
    },
    {
      icon: "/revamp/corefeatures/high-availability.svg",
      title: "High Availability Infrastructure",
      description: "Built on a resilient cloud platform that helps minimize downtime and ensures your website remains accessible even during unexpected traffic surges."
    },
    {
      icon: "/revamp/corefeatures/fast-storage.svg",
      title: "Lightning Fast NVMe Storage",
      description: "Accelerate website performance with enterprise-grade NVMe storage, delivering faster page loads, database operations, and application responsiveness."
    },
    {
      icon: "/revamp/corefeatures/security-protection.svg",
      title: "Enterprise Security Protection",
      description: "Keep your data secure with advanced security measures, continuous monitoring, firewall protection, and encrypted connections."
    },
    {
      icon: "/revamp/corefeatures/backup-and-recovery.svg",
      title: "Automated Backup & Recovery",
      description: "Daily backup protection helps safeguard your website and business data, allowing quick restoration whenever needed."
    },
    {
      icon: "/revamp/corefeatures/cloud-performance.svg",
      title: "Optimized Cloud Performance",
      description: "Designed to handle resource-intensive websites, eCommerce stores, business applications, and growing online platforms without compromising speed or stability."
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