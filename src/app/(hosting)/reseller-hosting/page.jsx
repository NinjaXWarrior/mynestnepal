import Benefits from "./components/Benefits";
import BenefitsOfReseller from "./components/BenefitsOfReseller";
import FAQS from "./components/FAQS";
import Hero from "./components/Hero";
import HostingPlans from "./components/HostingPlans";
import SEOScript from "./components/SEOScript";
import SEOSchema from "./components/SEOSchema";
import NewHero from "./components/NewHero";

import WeLoveHelping from "@/components/reusables/WeLoveHelping";
import PeoplesChoice from "@/components/layout/PeoplesChoice";
import AfterHero from "@/components/reusables/AfterHero";
import DomainSearch from "@/components/home/DomainSearch";
import RightLeft from "@/components/reusables/universal/RightLeft";
import LeftRight from "@/components/reusables/universal/LeftRight";
import StartJourney from "@/components/StartJourney";
import BenefitsHeader from "./components/BenefitsHeader";
import Comparision from "./components/Comparison";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";

import Chat from "@/components/reusables/Chat";
import Guarantee from "@/components/reusables/Guarantee";
import Neststandard from "@/components/reusables/Neststandard";
import Plan from "./components/Plan";
import Testimonials from "@/components/home/Testimonials";
import WebHostingBenefit from "@/components/reusables/Webhostingbenefit";
import Star from "@/components/reusables/Star";
import Why from "@/components/reusables/Why";
import Workspace from "./components/Workspace";
export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Reseller Hosting in Nepal | cPanel Reseller | Nest Nepal",
  keywords:
    "reseller hosting nepal, whm cpanel, reseller hosting in nepal, cloud reseller hosting, reseller web hosting",
  description:
    "Get the best reseller hosting in Nepal with free and unlimited cPanel/WH with super fast nvme-SSD & a free Domain name.",
  alternates: {
    canonical: "reseller-hosting/",
  },

  openGraph: {
    title: "Buy Reseller Hosting in Nepal | cPanel Reseller | Nest Nepal",
    description:
      "Get the best reseller hosting in Nepal with free and unlimited cPanel/WH with super fast nvme-SSD & a free Domain name.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "reseller-hosting/",
  },
};

export default async function page() {
  return (
    <>
      <Header />
      <SEOScript />
      <SEOSchema />
      {/* <Hero /> */}
      <NewHero />
      <Star />
      <HostingPlans />
      <Chat />
      {/* <Scroll /> */}
      <Comparision />
      <Plan />
      <Neststandard />
      <Workspace />
      <Guarantee />
      <WebHostingBenefit title={"Benefits of Reseller Hosting"} />
      <Testimonials />
      <Why />
      {/* <AfterHero />
      <HostingPlans />
      <BenefitsOfReseller />
      <WeLoveHelping />
      <Comparision /> */}
      {/* <div id="whynest">
        <BenefitsHeader />
        <RightLeft
          title="Take Control: Set Your Own Prices for Your Business."
          des="While many reseller programs focus on commission rates, ours stands out from the crowd. Enjoy the flexibility to establish your own profit margins, setting you apart from the rest in the realm of reselling opportunities. and eliminating the risk of resource contention from other users."
          link="#plans"
          buttonName="Get Started"
          image="/images/reseller-hosting/lr1.png"
          alt="Your Online Store powered by Cloud."
          // iconsrc="/images/reseller-hosting/rli1.png"
        />
      </div> */}
      {/* <LeftRight
        title="Build a Unique Identity with White-Label Reseller Hosting"
        des="Make Your Mark in the Digital World by Offering Customized Hosting Solutions Branded with Your Name, Building Trust and Standing Out in Your Industry."
        link="#plans"
        buttonName="Get Started"
        image="/images/reseller-hosting/lr2.png"
        alt="Concentrate on business growth with the effortless management features offered by reseller hosting. Streamline your operations and focus on expansion with our user-friendly hosting solutions."
        // iconsrc="/images/reseller-hosting/rli2.png"
      /> */}
      {/* <DomainSearch />
      <Benefits />
      <PeoplesChoice />
      <StartJourney /> */}
      <FAQS />
      <Footer />
    </>
  );
}
