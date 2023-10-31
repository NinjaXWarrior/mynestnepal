import AfterHero from "@/components/layout/AfterHero";
import Hero from "./components/Hero";
import Plans from "./components/Plans";
import Comparision from "./components/Comparision";
import StandardOnAll from "./components/StandardOnAll";
import WeLoveHelping from "./components/WeLoveHelping";
import BuildIdeasWithEase from "./components/BuildIdeasWithEase";
import BestNepaliHosting from "./components/BestNepaliHosting";
import CoolColaboration from "./components/CoolColaboration";
import RealTime from "./components/RealTime";
import FAQS from "./components/FAQS";
import StartJourney from "@/components/StartJourney";
import Testimonials from "@/components/Testimonials";
import Include from "./components/Include";

export const metadata = {
  title: "Buy Zoho Mail in Nepal | Authorized Reseller | Zoho Workplace",
  description:
    "Buy Zoho Workplace or Mail in Nepal at Rs. 199 per month from Nest Nepal. Get your Zoho Mail or Workspace from Best Reseller in Nepal at an affordable with 24/7 support",
  keywords:
    "Zoho workplace, zoho mail, zoho mail price, Email marketing, Email hosting, cloud storage, zoho mail pricing, zoho workplace pricing, Zoho email marketing, Zoho workplace in Nepal, Zoho Workplace pricing in Nepal, Zoho mail Nepal, Zoho providers in Nepal, Zoho hosting, Zoho hosting in Nepal",
};

export default async function page() {
  return (
    <>
      <Hero />
      <AfterHero />
      <Plans />
      <Include />
      {/* <Search /> */}
      <Comparision />
      <StandardOnAll />
      <WeLoveHelping />
      <BestNepaliHosting />
      <BuildIdeasWithEase />
      <CoolColaboration />
      <RealTime />
      <FAQS />
    </>
  );
}
