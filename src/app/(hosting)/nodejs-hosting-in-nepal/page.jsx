import Hero from "./components/Hero";
import HostingPlans from "./components/HostingPlans";
import WeLoveHelping from "@/components/reusables/WeLoveHelping";
import Comparison from "./components/Comparison";
import PeoplesChoice from "@/components/layout/PeoplesChoice";
import FAQS from "./components/FAQS";
import SEOScript from "./components/SEOScript";
import AfterHero from "@/components/reusables/AfterHero";
import BenefitsOfNodejs from "./components/BenefitsOfNodejs";
import DomainSearch from "@/components/home/DomainSearch";
import MajorBenefits from "./components/MajorBenefits";
import Benefits from "./components/Benefits";
import RightLeft from "@/components/reusables/universal/RightLeft";
import LeftRight from "@/components/reusables/universal/LeftRight";
import StartJourney from "@/components/StartJourney";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";
import NewHero from "./components/NewHero";
import Chat from "@/components/reusables/Chat";
import Guarantee from "@/components/reusables/Guarantee";
import Neststandard from "@/components/reusables/Neststandard";
import Plan from "./components/Plan";

import WebHostingBenefit from "@/components/reusables/Webhostingbenefit";
import Star from "@/components/reusables/Star";
import Why from "@/components/reusables/Why";
import Workspace from "./components/Workspace";
import Testimonials from "@/components/home/Testimonials";
import NewBenefit from "./components/NewBenefit";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Nodejs Hosting in Nepal | Best Nodejs Hosting - Nest Nepal",
  keyword:
    "Python hosting in Nepal, web hosting, server hosting, Python web applications, Django Hosting in Nepal, Django web hosting, Django host, Flask, WSGI, Python hosting plans, Python hosting providers, reliable hosting, fast hosting, affordable hosting",
  description:
    "Deploy Node.js or MERN stack apps with Nest Nepal in minutes. Start with basic Node.js hosting and scale up to dedicated servers as your needs grow.",
  alternates: {
    canonical: "nodejs-hosting-in-nepal/",
  },

  openGraph: {
    title: "Nodejs Hosting in Nepal | Best Nodejs Hosting - Nest Nepal",
    description:
      "Deploy Node.js or MERN stack apps with Nest Nepal in minutes. Start with basic Node.js hosting and scale up to dedicated servers as your needs grow.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "nodejs-hosting-in-nepal/",
  },
};

export default async function page() {
  return (
    <>
      <Header />
      <SEOScript />
      {/* <Hero /> */}
      <NewHero />
      <Star />
      <HostingPlans />
      <Plan />
      <Chat />
      <Comparison />
      {/* <Scroll /> */}
      <Workspace />
      <Guarantee />
      {/* <Neststandard /> */}
      <NewBenefit title={"Benefits of NodeJS Hosting"} />
      <Testimonials />
      <Why />
      {/* <AfterHero />
      <HostingPlans />
      <BenefitsOfNodejs />
      <WeLoveHelping />
      <Comparison />
      <Benefits /> */}
      {/* <RightLeft
        subtitle="#1"
        title="Customizable Hosting Solutions for Developers."
        image="/images/nodejs/lr1.png"
        alt="get easily migrated to nest nepal"
        des="Find flexible hosting solutions made just for developers. Enjoy full control, easy scalability, and all the tools you need to bring your projects to life."
        buttonName="Get Started"
        link="#plans"
        // iconsrc="/images/python/lrs1.png"
      />
      <LeftRight
        subtitle="#2"
        title="Robust Security Protocols to Safeguard Your Data."
        des="Safeguard your data with confidence using our strong and user-friendly security protocols, crafted to keep your information safe and sound."
        image="/images/nodejs/lr2.png"
        alt="wordpress based sites are very fast with nest nepal hosting"
        link="#plans"
        buttonName="Get Started"
        // iconsrc="/images/python/lrs2.png"
      />
      <RightLeft
        subtitle="#3"
        title="Lightning-Fast Network Speeds for Instant Gratification."
        image="/images/nodejs/lr3.png"
        alt="get easily migrated to nest nepal"
        des="Get what you need, when you need it. Enjoy lightning-fast network speeds for instant access, seamless streaming, and frustration-free browsing experiences."
        buttonName="Get Started"
        link="#plans"
        // iconsrc="/images/python/lrs1.png"
      /> */}
      {/* <Search /> */}
      {/* <Panel /> */}
      {/* <SupportAndGuidance /> */}
      {/* <PoweredByCloud /> */}
      {/* <Migrate /> */}
      {/* <Features /> */}
      {/* <BenefitsOfNodejsHosting /> */}
      {/* <LeftRight /> */}
      {/* <PeoplesChoice /> */}
      {/* <AndMore /> */}
      {/* <LakhsOfPlugins /> */}
      {/* <DomainSearch />
      <MajorBenefits />
      <PeoplesChoice />
      <StartJourney /> */}
      <FAQS />
      <Footer />
    </>
  );
}
