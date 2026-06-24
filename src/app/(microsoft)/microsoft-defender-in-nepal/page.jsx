import TopHeader from "@/components/TopHeader";
import PeoplesChoice from "@/components/home/PeoplesChoice";
import TrustedBy from "@/components/home/TrustedBy";

import Header from "@/components/layout/header/Header";
import Why from "@/components/reusables/Why";
import Complete from "./components/Complete";
import DefenderServices from "./components/DefenderServices";
import FAQS from "./components/FAQS";
import Hero from "./components/Hero";
import Plans from "./components/Plans";
import Protection from "./components/Protection";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import GridFeatures from "./components/Workspace";
import ComparisonPlansTable from "./components/ComparisonPlansTable";
import GradientWrapper from "@/app/(nord-vpn)/nord-vpn-partner-in-nepal/components/GradientWrapper";
import { Suspense } from "react";
import Workspace from "./components/Workspace";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Microsoft Defender in Nepal | Advanced Threat Protection & Cybersecurity | Nest Nepal",
  keywords:
    "microsoft defender in nepal, microsoft defender antivirus, defender microsoft​, antivirus software, microsoft antivirus, windows antivirus, antivirus with vpn, nepali antivirus, microsoft defender download​, microsoft defender update​, microsoft defender for endpoint, microsoft defender for business, microsoft defender for office 365, microsoft defender for cloud, malware antivirus, ransomware recovery software, anti ransomware, buy antivirus in nepal, download antivirus for windows 10, microsoft essential antivirus, microsoft defender advanced threat protection​, microsoft defender in windows 10​, endpoint detection and response , automated investigation and response, microsoft defender reseller nepal, microsoft defender license pricing, microsoft partner program, microsoft defender for endpoint pricing, download latest antivirus software, free antivirus software for windows, vulnerability management in microsoft defender, attack surface reduction in microsoft defender, antivirus software full version free download with key, nest nepal microsoft defender, microsoft reseller nest nepal, nest nepal microsoft partner, microsoft kathmandu, microsoft reseller in kathmandu, microsoft lalitpur",
  description:
    "Protect your business from cyber threats with Microsoft Defender in Nepal. Get real‑time endpoint security, antivirus, anti‑malware, automated investigation, and 24/7 local support.",
  alternates: {
    canonical: "microsoft-defender-in-nepal/",
  },

  openGraph: {
  title: "Microsoft Defender in Nepal | Advanced Threat Protection & Cybersecurity | Nest Nepal",
  description:
    "Protect your business from cyber threats with Microsoft Defender in Nepal. Get real‑time endpoint security, antivirus, anti‑malware, automated investigation, and 24/7 local support.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "microsoft-defender-in-nepal/",
  },
};

const page = () => {
  return (
    <div 
    style={{
      background: "url(https://res.cloudinary.com/dltfmxs9j/image/upload/v1781843348/Microsoft_Defender_qoyihd.webp) lightgray 50% / cover no-repeat"
    }}
    >
    <TopHeader />
      <Header />
      <SEOScript />
      <SEOSchema />
      <Hero />
      <TrustedBy showBorder={false} />
      <Plans  />
      <DefenderServices />
      <Protection />
      <Complete />
      <Suspense>
      <ComparisonPlansTable />
      </Suspense>
      <Workspace />
      <PeoplesChoice />
      <Why />
      <FAQS />
<<<<<<< Updated upstream
      {/* </GradientWrapper> */}
    {/* </GradientWrapper> */}
    </div>
  );
=======
   </main>
     );
>>>>>>> Stashed changes
};

export default page;
