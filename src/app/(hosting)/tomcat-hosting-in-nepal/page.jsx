import SupportAndGuidance from "@/components/reusables/SupportAndGuidance";
import Features from "./components/Features";
import Hero from "./components/Hero";
import HostingPlans from "./components/HostingPlans";
import AndMore from "./components/AndMore";
import BenefitsOfTomcatHosting from "./components/BenefitsOfTomcatHosting";
import CMS from "./components/CMS";
import Migrate from "./components/Migrate";
import PoweredByTomcat from "./components/PoweredByTomcat";
import InOurHands from "./components/InOurHands";
import WeLoveHelping from "@/components/reusables/WeLoveHelping";
import FAQS from "./components/FAQS";
import SEOScript from "./components/SEOScript";
import AfterHero from "@/components/reusables/AfterHero";
import PeoplesChoice from "@/components/layout/PeoplesChoice";
import DomainSearch from "@/components/home/DomainSearch";
import MajorBenefits from "./components/MajorBenefits";
import Benefits from "./components/Benefits";
import RightLeft from "@/components/reusables/universal/RightLeft";
import LeftRight from "@/components/reusables/universal/LeftRight";
import BenefitsOfTomcat from "./components/BenefitsOfTomcat";
import Comparison from "./components/Comparison";
import StartJourney from "@/components/StartJourney";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";
import NewHero from "./components/NewHero";
import Chat from "@/components/reusables/Chat";
import Guarantee from "@/components/reusables/Guarantee";
import Neststandard from "@/components/reusables/Neststandard";
import Plan from "./components/Plan";
import Testimonials from "@/components/home/Testimonials";
import WebHostingBenefit from "@/components/reusables/Webhostingbenefit";
import Star from "@/components/reusables/Star";
import Why from "@/components/reusables/Why";
import Workspace from "./components/Workspace";
import NewBenefit from "../nodejs-hosting-in-nepal/components/NewBenefit";
// import AnotherBenefit from "@/components/reusables/AnotherBenefit";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Tomcat Hosting in Nepal | Best Tomcat Hosting - Nest Nepal",
  keyword:
    "Tomcat Nepal, Java Hosting Nepal, Tomcat Hosting, Nepal Web Hosting, Tomcat Server, Java Tomcat Nepal, Tomcat VPS, Nepal Tomcat, Tomcat Cloud, Web Hosting Nepal, Tomcat Solutions, Tomcat Plans, Tomcat Services, Nepal Java Hosting, Tomcat Hosting Plan",
  description:
    "Buy Tomcat Hosting in Nepal from Nest Nepal and enjoy high-performance server capabilities. Get affordable prices and reliable service for your web applications.",
  alternates: {
    canonical: "tomcat-hosting-in-nepal/",
  },

  openGraph: {
    title: "Tomcat Hosting in Nepal | Best Tomcat Hosting - Nest Nepal",
    description:
      "Buy Tomcat Hosting in Nepal from Nest Nepal and enjoy high-performance server capabilities. Get affordable prices and reliable service for your web applications.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "tomcat-hosting-in-nepal/",
  },
};

export default async function page() {
  return (
    <>
      <Header />
      <SEOScript />
      {/* <Hero /> */}
      {/* <AnotherBenefit /> */}
      <NewHero/>
      <Star />
      <HostingPlans />
      <Plan />
      <Chat />
    
      <Testimonials />
      {/* <Neststandard /> */}
      <Workspace />
      <Guarantee />
      <NewBenefit title={"Benefits of Tomcat Hosting"} />
      {/* <WebHostingBenefit title={"Benefits of WordPress Hosting"} /> */}
      <Why />
      {/* <AfterHero /> */}
      {/* <Features /> */}
      {/* <HostingPlans />
      <BenefitsOfTomcat />
      <WeLoveHelping />
      <Comparison /> */}
      {/* <SupportAndGuidance /> */}
      {/* <AndMore /> */}
      {/* <BenefitsOfTomcatHosting /> */}
      {/* <CMS /> */}
      {/* <Migrate /> */}
      {/* <PoweredByTomcat /> */}
      {/* <InOurHands /> */}
      {/* <WeLoveHelping /> */}
      {/* <Benefits />
      <RightLeft
        subtitle="#1"
        title="Comprehensive Monitoring and Analytics Solutions."
        image="/images/tomcat/lr1.png"
        alt="get easily migrated to nest nepal"
        des="Gain insights into the performance and health of your Python applications with built-in monitoring and analytics tools, allowing you to identify and address issues proactively."
        buttonName="Get Started"
        link="#plans"
        // iconsrc="/images/python/lrs1.png"
      /> */}
      {/* <LeftRight
        subtitle="#2"
        title="Developer-Friendly Tools & Services."
        des="Access developer-friendly tools and utilities such as SSH (Secure Shell) access, Git integration, and remote debugging support, empowering developers to streamline development workflows and optimize application performance."
        image="/images/tomcat/lr2.png"
        alt="wordpress based sites are very fast with nest nepal hosting"
        link="#plans"
        buttonName="Get Started"
        // iconsrc="/images/python/lrs2.png"
      />
      <RightLeft
        subtitle="#3"
        title="Load Balancing and Auto-Scaling"
        image="/images/tomcat/lr3.png"
        alt="get easily migrated to nest nepal"
        des="Implement load balancing and auto-scaling capabilities to distribute traffic evenly across multiple servers and automatically scale resources up or down based on demand, ensuring optimal performance and availability under varying workloads."
        buttonName="Get Started"
        link="#plans"
        // iconsrc="/images/python/lrs1.png"
      /> */}
      {/* <DomainSearch />
      <MajorBenefits />
      <PeoplesChoice />
      <StartJourney /> */}
      <FAQS />
      <Footer />
    </>
  );
}
