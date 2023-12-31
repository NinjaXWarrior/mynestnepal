import Hero from "./components/Hero";
import HostingPlans from "./components/HostingPlans";
import WeLoveHelping from "@/components/reusables/WeLoveHelping";
import Comparision from "./components/Comparision";
import ResHost from "./components/ResHost";
import SupportAndAssitance from "./components/SupportAndAssitance";
import EasySetup from "./components/EasySetup";
import BestResellerHostingProvider from "./components/BestResellerHostingProvider";
import Include from "./components/Include";
import BenefitsOfReseller from "./components/BenefitsOfReseller";
import PeoplesChoice from "@/components/layout/PeoplesChoice";
import CMS from "./components/CMS";
import CreateAWebsite from "./components/CreateAWebsite";
import FAQS from "./components/FAQS";
import NewHero from "./components/NewHero";
import AfterHero from "@/components/reusables/AfterHero";
import DomainSearch from "@/components/home/DomainSearch";
import Benefits from "./components/Benefits";
import RightLeft from "@/components/reusables/universal/RightLeft";
import LeftRight from "@/components/reusables/universal/LeftRight";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Reseller Hosting in Nepal | cPanel Reseller | Nest Nepal",
  keywords:
    "reseller hosting nepal, whm cpanel, reseller hosting in nepal, cloud reseller hosting, reseller web hosting",
  description:
    "Get best reseller hosting in Nepal with free and unlimited cPanel/WHM. Nest Nepal provides unlimited Reseller hosting Services in Nepal with super fast nvme-SSD & a free Domain name.",

  openGraph: {
    title: "Buy Reseller Hosting in Nepal | cPanel Reseller | Nest Nepal",
    description:
      "Get best reseller hosting in Nepal with free and unlimited cPanel/WHM. Nest Nepal provides unlimited Reseller hosting Services in Nepal with super fast nvme-SSD & a free Domain name.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
  },
};

export default async function page() {
  return (
    <>
      <NewHero />
      <AfterHero  />
      {/* <AfterHero /> */}
      <HostingPlans />
      <WeLoveHelping />
      <Comparision />
      <div id="whynest">
        <RightLeft
          title="Its Your Business, Charge your Amount."
          des="While other reseller programs may talk about commission rates, ours stands out from the crowd. Here you can set your own margins."
          link="#plans"
          buttonName="Get Started"
          image="/images/reseller-hosting/1.png"
          alt="Your Online Store powered by Cloud."
          iconsrc="/images/reseller-hosting/rli1.png"
        />
      </div>
      <LeftRight
        title="User-friendly interface for hassle-free operations."
        des="Focus on growing your business while enjoying the seamless management capabilities provided by reseller hosting."
        link="#plans"
        buttonName="Get Started"
        image="/images/reseller-hosting/2.png"
        alt="We offer a free migration service to help our customers transfer their data from their existing hosting provider to our cloud platform with ease."
        iconsrc="/images/reseller-hosting/rli2.png"
      />
      {/* <Search /> */}
      {/* <ResHost /> */}
      {/* <SupportAndAssitance /> */}
      {/* <EasySetup /> */}
      {/* <BestResellerHostingProvider /> */}
      {/* <Include /> */}
      {/* <BenefitsOfReseller /> */}
      {/* <LeftRight /> */}
      {/* <CMS /> */}
      {/* <CreateAWebsite /> */}
      <DomainSearch />
      <Benefits />
      <PeoplesChoice />
      <FAQS />
    </>
  );
}
