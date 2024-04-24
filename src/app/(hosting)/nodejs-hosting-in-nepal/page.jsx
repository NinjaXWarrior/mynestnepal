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

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Nodejs Hosting in Nepal | Best Nodejs Hosting - Nest Nepal",
  keyword:
    "nodejs hosting in nepal, javascript hosting in nepal, express js hosting in nepal, react hosting in nepal, mern stack hosting in nepal, best nodejs hosting in nepal",
  description:
    "Deploy Nodejs application or website with Nest Nepal in few minutes. Whether you're looking for nodejs hosting in Nepal or mern stack hosting in Nepal, You can begin with basic nodejs hosting and scale up to dedicated servers as your requirement grows.",
  alternates: {
    canonical: "nodejs-hosting-in-nepal/",
  },

  openGraph: {
    title: "Nodejs Hosting in Nepal | Best Nodejs Hosting - Nest Nepal",
    description:
      "Deploy Nodejs application or website with Nest Nepal in few minutes. Whether you're looking for nodejs hosting in Nepal or mern stack hosting in Nepal, You can begin with basic nodejs hosting and scale up to dedicated servers as your requirement grows.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "nodejs-hosting-in-nepal/",
  },
};

export default async function page() {
  return (
    <>
      <SEOScript />
      <Hero />
      <AfterHero />
      <HostingPlans />
      <BenefitsOfNodejs />
      <WeLoveHelping />
      <Comparison />
      <Benefits />
      <RightLeft
        subtitle="#1"
        title="Load Balancing and Auto-Scaling"
        image="/images/python/lr1.png"
        alt="get easily migrated to nest nepal"
        des="Implement load balancing and auto-scaling capabilities to distribute traffic evenly across multiple servers and automatically scale resources up or down based on demand, ensuring optimal performance and availability under varying workloads."
        buttonName="Get Started"
        link="#plans"
        iconsrc="/images/python/lrs1.png"
      />
      <LeftRight
        subtitle="#2"
        title="Advanced Monitoring and Analytics."
        des="Utilize advanced monitoring and analytics tools to track server performance, monitor resource utilization, identify bottlenecks, and optimize application performance in real-time."
        image="/images/python/lr2.png"
        alt="wordpress based sites are very fast with nest nepal hosting"
        link="#plans"
        buttonName="Get Started"
        iconsrc="/images/python/lrs2.png"
      />
      <RightLeft
        subtitle="#3"
        title="Developer-Friendly Tools & Services."
        image="/images/python/lr3.png"
        alt="get easily migrated to nest nepal"
        des="Access developer-friendly tools and utilities such as SSH (Secure Shell) access, Git integration, and remote debugging support, empowering developers to streamline development workflows and optimize application performance."
        buttonName="Get Started"
        link="#plans"
        iconsrc="/images/python/lrs1.png"
      />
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
      <DomainSearch />
      <MajorBenefits />
      <PeoplesChoice />
      <FAQS />
    </>
  );
}
