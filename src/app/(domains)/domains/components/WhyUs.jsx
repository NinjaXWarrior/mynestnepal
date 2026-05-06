import FeatureCarousel from "@/components/reusables/FeatureCarousal";
import { AppWindow, ArrowLeftRightIcon, EarthLock, Network, Phone } from "lucide-react";
import React from "react";

const featuresData = {
  title: (
    <>
      Why Choose Nest Nepal <br /> for Your Domain Registration ?
    </>
  ),
  subtitle:
    "Start Your Website & Flourish Your Business Online with the Best Domain Registrar in Nepal.",
  features: [
    {
      icon: <AppWindow className="w-5 h-5 text-white" />,
      title: "Instant Domain Registration",
      description:
        "Emphasizes fast and hassle‑free registration process, letting users secure their domain quickly",
    },
    {
      icon: <Network className="w-5 h-5 text-white" />,
      title: "DNS Management Tools",
      description:
        "After registering, customers can easily manage DNS settings",
    },
    {
      icon: <ArrowLeftRightIcon className="w-5 h-5 text-white" />,
      title: "Transfer & Migration Support",
      description:
        "Users can transfer their existing domains or migrate their website",
    },
    {
      icon: <Phone className="w-5 h-5 text-white" />,
      title: "24/7 Expert Support",
      description:
        "Round‑the‑clock support is highlighted, which builds trust and reassurance ",
    },
    {
      icon: <EarthLock className="w-5 h-5 text-white" />,
      title: "Domain Privacy Protection",
      description:
        "Offer WHOIS privacy protection to safeguard personal information tied to domain ownership",
    },
  ],
};

const WhyUs = () => {
  return (
    <div>
      <FeatureCarousel {...featuresData}/>
    </div>
  );
};

export default WhyUs;
