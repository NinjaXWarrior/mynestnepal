import Header from "@/components/layout/header/Header";
import Collaborate from "./components/Collaborate";
import Complete from "./components/Complete";
import FirstLine from "./components/FirstLine";
import Hero from "./components/Hero";
import Plans from "./components/Plans";
import Protection from "./components/Protection";
import Turn from "./components/Turn";
import Footer from "@/components/layout/footer";
import TrustedBy from "@/components/home/TrustedBy";
import FAQS from "./components/FAQS";
import BeginJourney from "./components/BeginJourney";
import Workspace from "./components/Workspace"
import SEOScript from "./components/SEOScript";
import SEOSchema from "./components/SEOSchema";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Microsoft Defender in Nepal | All-in-One Antivirus | Nest Nepal",
  keywords:
    "microsoft defender in nepal, microsoft defender antivirus, defender microsoft​, antivirus software, microsoft antivirus, windows antivirus, antivirus with vpn, nepali antivirus, microsoft defender download​, microsoft defender update​, microsoft defender for endpoint, microsoft defender for business, microsoft defender for office 365, microsoft defender for cloud, malware antivirus, ransomware recovery software, anti ransomware, buy antivirus in nepal, download antivirus for windows 10, microsoft essential antivirus, microsoft defender advanced threat protection​, microsoft defender in windows 10​, endpoint detection and response , automated investigation and response, microsoft defender reseller nepal, microsoft defender license pricing, microsoft partner program, microsoft defender for endpoint pricing, download latest antivirus software, free antivirus software for windows, vulnerability management in microsoft defender, attack surface reduction in microsoft defender, antivirus software full version free download with key, nest nepal microsoft defender, microsoft reseller nest nepal, nest nepal microsoft partner, microsoft kathmandu, microsoft reseller in kathmandu, microsoft lalitpur",
  description:
    "Get Microsoft Defender in Nepal with AI-powered antivirus, ransomware defense & endpoint protection. Available via Nest Nepal, an official Microsoft Partner.",
  alternates: {
    canonical: "microsoft-defender-in-nepal/",
  },

  openGraph: {
    title: "Microsoft Defender in Nepal | All-in-One Antivirus | Nest Nepal",
    description:
      "Get Microsoft Defender in Nepal with AI-powered antivirus, ransomware defense & endpoint protection. Available via Nest Nepal, an official Microsoft Partner.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "microsoft-defender-in-nepal/",
  },
};

const page = () => {
  return (
    <div>
      <Header />
      <SEOScript />
      <SEOSchema />
      <Hero />
      <TrustedBy />
      <Plans />
      <Complete />
      <BeginJourney />
      <FirstLine />
      <Protection />
      <Workspace />
      <Turn />
      <FAQS />
      <Collaborate />
      <Footer />
    </div>
  );
};

export default page;
