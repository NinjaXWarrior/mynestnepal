"use client";

import { ShieldCheck, User } from "lucide-react";
import FeatureCarousel from "../reusables/FeatureCarousal";

const featuresData = {
  title: (
    <>
      Why Thousands <br /> Trust Nest Nepal
    </>
  ),
  subtitle:
    "Reliable and secure hosting backed by happy customers across Nepal.",
  bgImage: "/images/optimized/home/blue_frame.png",
  features: [
    {
      icon: <User size={24} className="text-white" />,
      title: "10K+ Happy Customers",
      description:
        "From small startups to established businesses, thousands trust Nest Nepal to power their websites reliably every day.",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={16}
          height={16}
          viewBox="0 0 16 16"
          className="size-7 text-white"
        >
          <path
            fill="currentColor"
            d="M11.251.068a.5.5 0 0 1 .227.58L9.677 6.5H13a.5.5 0 0 1 .364.843l-8 8.5a.5.5 0 0 1-.842-.49L6.323 9.5H3a.5.5 0 0 1-.364-.843l8-8.5a.5.5 0 0 1 .615-.09zM4.157 8.5H7a.5.5 0 0 1 .478.647L6.11 13.59l5.732-6.09H9a.5.5 0 0 1-.478-.647L9.89 2.41z"
          ></path>
        </svg>
      ),
      title: "Ultra-Fast SSD Cloud Servers",
      description:
        "Our NVMe SSD cloud servers ensure your website loads in seconds, giving visitors a smooth, seamless experience.",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={24}
          height={24}
          viewBox="0 0 24 24"
          className="size-7 text-white"
        >
          <path
            fill="currentColor"
            d="M12 2C6.49 2 2 6.49 2 12v5c0 .55.45 1 1 1h3c.55 0 1-.45 1-1v-5c0-.55-.45-1-1-1H4.07C4.56 7.06 7.93 4 12 4s7.44 3.06 7.93 7H18c-.55 0-1 .45-1 1v5c0 .55.45 1 1 1h2v1c0 .55-.45 1-1 1h-4c0-.55-.45-1-1-1h-4c-.55 0-1 .45-1 1v1c0 .55.45 1 1 1h9c1.65 0 3-1.35 3-3v-7c0-5.51-4.49-10-10-10"
          ></path>
        </svg>
      ),
      title: "24/7 Nepal-Based Support",
      description:
        "Our friendly local support team is always available to guide you, solve issues, or assist with migrations anytime you need help.",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={24}
          height={24}
          viewBox="0 0 24 24"
          className="size-7 text-white"
        >
          <g fill="none" stroke="currentColor" strokeWidth={1}>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 15a8.25 8.25 0 1 0 16.5 0a8.25 8.25 0 0 0-16.5 0"
            ></path>
            <path d="M9.75 15a2.25 2.25 0 1 0 4.5 0a2.25 2.25 0 0 0-4.5 0Z"></path>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6.75 8.635V6a5.25 5.25 0 1 1 10.5 0v2.635"
            ></path>
          </g>
        </svg>
      ),
      title: "Free SSL & Daily Backups",
      description:
        "Keep your site secure with free SSL certificates and automatic daily backups, so you never lose important data.",
    },
    {
      icon: <ShieldCheck size={24} className="text-white" />,
      title: "99.99% Uptime Guarantee",
      description:
        "Enjoy peace of mind knowing your website is online almost all the time, with minimal planned downtime.",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={24}
          height={24}
          viewBox="0 0 24 24"
          className="size-7 text-white"
        >
          <path
            fill="currentColor"
            d="m8.243 7.34l-6.38.925l-.113.023a1 1 0 0 0-.44 1.684l4.622 4.499l-1.09 6.355l-.013.11a1 1 0 0 0 1.464.944l5.706-3l5.693 3l.1.046a1 1 0 0 0 1.352-1.1l-1.091-6.355l4.624-4.5l.078-.085a1 1 0 0 0-.633-1.62l-6.38-.926l-2.852-5.78a1 1 0 0 0-1.794 0z"
          ></path>
        </svg>
      ),
      title: "Trusted Across Nepal",
      description:
        "We understand local needs and regulations, providing hosting solutions tailored to Nepali companies and entrepreneurs",
    },
  ],
};

const WhyWork = () => {
  return (
    <div>
      <FeatureCarousel {...featuresData} />
    </div>
  );
};

export default WhyWork;
