import Benefits from "./components/Benefits";
import BenefitsOfEcom from "./components/BenefitsOfEcom";
import Comparison from "./components/Comparison";
import FAQS from "./components/FAQS";
import Hero from "./components/Hero";
import HostingPlans from "./components/HostingPlans";
import SEOScript from "./components/SEOScript";
import SEOSchema from "./components/SEOSchema";
import NewHero from "./components/NewHero";
import WeLoveHelping from "@/components/reusables/WeLoveHelping";
import PeoplesChoice from "@/components/layout/PeoplesChoice";
import DomainSearch from "@/components/home/DomainSearch";
import RightLeft from "@/components/reusables/universal/RightLeft";
import LeftRight from "@/components/reusables/universal/LeftRight";
import AfterHero from "@/components/reusables/AfterHero";
import StartJourney from "@/components/StartJourney";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";
import BenefitsHeader from "./components/BenefitsHeader";

import SalesChat from "@/components/reusables/chat";
import Guarantee from "../../../components/reusables/Guarantee";
import Neststandard from "../../../components/reusables/Neststandard";
import Plan from "./components/Plan";

import Star from "../../../components/reusables/Star";
import Why from "../../../components/reusables/Why";
import Workspace from "./components/Workspace";
import Benefit from "./components/benefittitle";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Ecommerce Hosting in Nepal - Nest Nepal",
  keywords:
    "ecommerce hosting in nepal, enterprise hosting in nepal, high load hosting, cloud hosting nepal, scalabale hosting in nepal",
  description:
    "Get eCommerce Hosting in Nepal starting from Rs. 1099/mo with dedicated resources meant for enterprises, free domain name, scalable cloud servers & a cPanel Account.",
  alternates: {
    canonical: "ecommerce-hosting-in-nepal/",
  },

  openGraph: {
    title: "Buy Ecommerce Hosting in Nepal - Nest Nepal",
    description:
      "Get eCommerce Hosting in Nepal starting from Rs. 1099/mo with dedicated resources meant for enterprises, free domain name, scalable cloud servers & a cPanel Account.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "ecommerce-hosting-in-nepal/",
  },
};

export default async function page() {
  return (
    <>
      <Header />
      <SEOScript />
      <SEOSchema />
      {/* <Hero /> */}
      <NewHero/>
      <Star />
      <SalesChat />
      {/* <Scroll /> */}
      <Plan />
      <Neststandard />
      <Workspace />
      <Guarantee />
     <Benefit />
      <Why />
      {/* <AfterHero />
      <HostingPlans />
      <BenefitsOfEcom />
      <WeLoveHelping />
      <Comparison /> */}
      {/* <div id="whynest">
        <BenefitsHeader
          buttonTitle="Navigating The Perks"
          title1="Ecommerce Hosting"
          title2="with Nest Nepal."
          description="Experience Enhanced Digital Presence and Superior Performance with Nest Nepal's WordPress Hosting: Offering Unmatched Reliability, Blazing Fast Speeds, and Robust Security to Power Your Online Success."
        />
        <RightLeft
          subtitle="#1"
          title="Made for Loads & Traffic Spikes"
          des="The first class eCommerce Hosting in Nepal. Take the advantage of Global Cloud Platforms which comes with Load Balancers, Free DDoS Protection, White labelled Nameservers, Scalability and Priority support - Included in eCommerce Hosting by Nest Nepal"
          link="#plans"
          buttonName="Get Started"
          image="/images/ecom/1.png"
          alt="Boost your Digital Business Potential With eCommerce Hosting"
          // iconsrc="/images/ecom/rli1.png"
        />
      </div> */}
      {/* <LeftRight
        subtitle="#2"
        title="Boost Ecommerce Confidence with Robust Security Measures"
        des="Our Website Backup automatically backs up your data – every day. You can restore your data with a single click. Plus, we do run a Daily Malware scan to ensure Your WordPress."
        link="#plans"
        buttonName="Get Started"
        image="/images/ecom/2.png"
        alt="Benefit from our automated Website Backup that securely backs up your data daily, allowing for effortless restoration with a single click. Additionally, our Daily Malware scans provide extra security measures to safeguard your website."
        // iconsrc="/images/ecom/rli2.png"
      />
      <RightLeft
        subtitle="#3"
        title="Your eCommerce, Your Business"
        des="The eCommerce Hosting in Nepal Plans are made in Such a way that they are highly scalable, Efficient and are Guaranteed with 100% Uptime. This means that your Hosting Server never goes down."
        link="#plans"
        buttonName="Get Started"
        image="/images/ecom/3.png"
        alt="Boost your Digital Business Potential With eCommerce Hosting"
        // iconsrc="/images/ecom/rli3.png"
      /> */}
      {/* <LeftRight
        subtitle="High Uptime & Reliability"
        title="Sales in Full Swing? No Need to Stress About Downtime!"
        des="Ecommerce hosting prioritize maintaining a high level of uptime, ensuring that your online store remains accessible to customers at all times. Reliable hosting infrastructure and server optimization measures minimize the risk of downtime, keeping your store open for business."
        link="#plans"
        buttonName="Get Started"
        image="/images/ecom/4.jpg"
        alt="Boost your Digital Business Potential With eCommerce Hosting"
        iconsrc="/images/ecom/rli4.png"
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
