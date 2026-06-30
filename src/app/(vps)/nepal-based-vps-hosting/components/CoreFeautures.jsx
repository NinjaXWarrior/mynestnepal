"use client";

import Image from "next/image";
import FeatureCarousel from "@/components/reusables/FeatureCarousal";

// Localized content object containing the features data
const CORE_FEATURES_DATA = {
  title: "Core Features and Performance",
  subtitle:
    "Get the flexible resources and tools needed to run your custom scripts.",
  bgImage: "/images/optimized/home/blue_frame.png",
  features: [
    {
      icon: "/revamp/corefeatures/free-ssl-certificate.svg",
      title: "Dedicated Network IP",
      description:
        "Protect your digital identity and improve mail delivery using a unique, isolated IP address specially assigned to your server.",
    },
    {
      icon: "/revamp/corefeatures/uptime-guarantee.svg",
      title: "Full Root Access and Control",
      description:
        "Enjoy complete administrative SSH access to install custom server environments, control panels, and server software tools. ",
    },
    {
      icon: "/revamp/corefeatures/unlimited-bandwidth.svg",
      title: "Open Source Environment",
      description:
        "Deploy your favorite Linux distributions cleanly, including Ubuntu, CentOS, or Debian, without any environment limits.",
    },
    {
      icon: "/revamp/corefeatures/wordpress.svg",
      title: "Massive Bandwidth Allocation",
      description:
        "Manage heavy user traffic spikes smoothly with large network pipes engineered for data-intensive enterprise systems.",
    },
    {
      icon: "/revamp/corefeatures/whm-and-cpanel.svg",
      title: "Custom Configuration Management",
      description:
        "Modify system files, adjust security firewall rules, and configure port settings precisely to match your app builds.",
    },
    {
      icon: "/revamp/corefeatures/fast-storage.svg",
      title: "High-Speed NVMe Storage",
      description:
        "Experience significantly faster data loading speeds and peak app performance with our modern SSD storage drives.",
    },
  ],
};

const renderTitle = (title) =>
  title
    .split("\n")
    .map((line, idx) => (idx === 0 ? line : [<br key={idx} />, line]));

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
