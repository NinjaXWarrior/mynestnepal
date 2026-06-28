"use client";

import React from "react";
import Image from "next/image";
import FeatureCarousel from "@/components/reusables/FeatureCarousal";

// Localized content object containing the features data
const CORE_FEATURES_DATA = {
  title: "Key Features and Performance",
  subtitle: "Get the secure resources and tools needed to run your online business.",
  bgImage: "/images/optimized/home/blue_frame.png",
  features: [
    {
      icon: "/revamp/corefeatures/uptime-guarantee.svg",
      title: "99.99% Uptime",
      description: "Keep your store online at all times with reliable infrastructure, active monitoring, and a 99.99% uptime guarantee."
    },
    {
      icon: "/revamp/corefeatures/free-ssl-certificate.svg",
      title: "Free SSL Certificate",
      description: "Secure your online shop automatically with free Let's Encrypt SSL certificates to protect critical customer data."
    },
    {
      icon: "/revamp/corefeatures/woo-commerce.svg",
      title: "One-Click WooCommerce",
      description: "Launch your online marketplace instantly with pre-configured software optimized for fast and smooth digital sales."
    },
    {
      icon: "/revamp/corefeatures/ddos-protection.svg",
      title: "Advanced DDoS Protection",
      description: "Defend your digital shop from malicious online attacks with powerful, real-time security filters and traffic shielding."
    },
    {
      icon: "/revamp/corefeatures/fast-storage.svg",
      title: "High-Speed NVMe Storage",
      description: "Accelerate your website loading times using top-tier solid-state drives designed for lightning-fast database performance."
    },
    {
      icon: "/revamp/corefeatures/unlimited-bandwidth.svg",
      title: "Unlimited Bandwidth",
      description: "Handle massive spikes in holiday customer traffic without worrying about data limits, bandwidth caps, or extra fees."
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