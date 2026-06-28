"use client";

import React from "react";
import Image from "next/image";
import FeatureCarousel from "@/components/reusables/FeatureCarousal";

// Localized content object containing the features data
const CORE_FEATURES_DATA = {
  title: "Core Features & Performance",
  subtitle: "Get the optimized resources and tools needed to run your website content fast.",
  bgImage: "/images/optimized/home/blue_frame.png",
  features: [
    {
      icon: "/revamp/corefeatures/uninterrupted-performance.svg",
      title: "Uninterrupted Performance",
      description: "Experience consistent website speed and reliability with high-performance infrastructure designed to keep your WordPress site running smoothly."
    },
    {
      icon: "/revamp/corefeatures/high-performing.svg",
      title: "High-Performing Websites",
      description: "Load pages instantly with NVMe SSD storage and LiteSpeed web servers. Higher SEO rankings and better user experience."
    },
    {
      icon: "/revamp/corefeatures/wordpress.svg",
      title: "1 Click WordPress Installation",
      description: "Launch your website instantly with a single click. Skip complex setups and database configurations to start creating right away."
    },
    {
      icon: "/revamp/corefeatures/wordpress-support.svg",
      title: "WordPress Specific Support",
      description: "Get direct access to certified experts for your site. We handle the technical server optimization so you can grow your business."
    },
    {
      icon: "/revamp/corefeatures/uptime-guarantee.svg",
      title: "99.99% Uptime Guarantee",
      description: "Ensure your digital shop stays live around the clock. Enterprise hardware is monitored 24/7 to prevent interruptions."
    },
    {
      icon: "/revamp/corefeatures/free-ssl-certificate.svg",
      title: "Free SSL Certificate",
      description: "Boost visitor trust and secure data instantly. Every plan includes an automated SSL certificate that renews effortlessly."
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