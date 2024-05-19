import Hero from "./components/Hero";
import FAQS from "./components/FAQS";
import Plans from "./components/Plans";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import Comparision from "./components/Comparision";
import OtherSimilar from "./components/OtherSimilar";
import BenefitsOfZoho from "./components/BenefitsOfZoho";
import CreateAWebsite from "./components/CreateAWebsite";

import AfterHero from "@/components/reusables/AfterHero";
import DomainSearch from "@/components/home/DomainSearch";
import PeoplesChoice from "@/components/layout/PeoplesChoice";
import WeLoveHelping from "@/components/reusables/WeLoveHelping";
import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";
import BenefitsHeader from "./components/BenefitsHeader";
import StartJourney from "@/components/StartJourney";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Zoho Mail in Nepal | Authorized Reseller | Zoho Workplace",
  description:
    "Buy Zoho Workplace or Mail in Nepal at Rs. 199 per month from Nest Nepal. Get your Zoho Mail or Workspace from Best Reseller in Nepal at an affordable with 24/7 support",
  keywords:
    "Zoho workplace, zoho mail, zoho mail price, Email marketing, Email hosting, cloud storage, zoho mail pricing, zoho workplace pricing, Zoho email marketing, Zoho workplace in Nepal, Zoho Workplace pricing in Nepal, Zoho mail Nepal, Zoho providers in Nepal, Zoho hosting, Zoho hosting in Nepal",
  alternates: {
    canonical: "zoho/",
  },

  openGraph: {
    title: "Buy Zoho Mail in Nepal | Authorized Reseller | Zoho Workplace",
    description:
      "Buy Zoho Workplace or Mail in Nepal at Rs. 199 per month from Nest Nepal. Get your Zoho Mail or Workspace from Best Reseller in Nepal at an affordable with 24/7 support",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "zoho/",
  },
};

export default async function page() {
  return (
    <>
      <SEOScript />
      <SEOSchema />
      <Hero />
      <AfterHero />
      <Plans />
      <BenefitsOfZoho />
      <WeLoveHelping />
      <Comparision />
      <div id="whynest">
        <BenefitsHeader />
        <RightLeft
          subtitle="#1"
          title="Seamless Collaboration with Zoho Meetings"
          des="Experience the power of streamlined communication and collaboration with Zoho Meetings. With its comprehensive suite of business communication tools, Zoho Meetings allows you to effortlessly connect with colleagues, enabling smooth and productive conversations that drive your business forward."
          link="#plans"
          buttonName="Get Started"
          image="/images/zoho/lr1.png"
          alt="zoho reseller in Nepal"
          iconsrc="/images/zoho/rli1.png"
        />
      </div>

      <LeftRight
        subtitle="#2"
        title="Unleash The Power of Zoho Connect"
        des="Zoho Connect is a comprehensive collaboration platform that fosters seamless communication and engagement within teams. Featuring a unified workspace, it combines chat, file sharing, and task management. With customizable channels and real-time updates, Zoho Connect empowers teams to collaborate efficiently, enhancing productivity and fostering a collaborative work culture."
        link="#plans"
        buttonName="Get Started"
        image="/images/zoho/lr2.png"
        alt="zoho connect in Nepal"
        iconsrc="/images/zoho/rli2.png"
      />
      <RightLeft
        subtitle="#3"
        title="Empower Your Team with Secure Cloud Storage and Collaboration"
        des="Zoho Drive is a powerful cloud storage and file management platform that revolutionizes the way teams store, access, and collaborate on their important files and documents. With its robust features and intuitive interface, Zoho Drive empowers organizations to streamline their file management processes, enhance collaboration, and ensure secure data storage."
        link="#plans"
        buttonName="Get Started"
        image="/images/zoho/lr3.png"
        alt="Your Online Store powered by Cloud."
        iconsrc="/images/zoho/rli3.png"
      />
      <DomainSearch />
      <OtherSimilar />
      {/* <CreateAWebsite /> */}
      <PeoplesChoice />
      <StartJourney />
      <FAQS />
    </>
  );
}
