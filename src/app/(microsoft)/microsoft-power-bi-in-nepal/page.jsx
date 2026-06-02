import TrustedBy from "@/components/home/TrustedBy";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import BeginJourney from "./components/BeginJourney";
import Collaborate from "./components/Collaborate";
import Complete from "./components/Complete";
import Data from "./components/Data";
import Defender from "./components/Defender";
import FAQS from "./components/FAQS";
import Hero from "./components/Hero";
import Plans from "./components/Plans";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import Transform from "./components/Transform";
import Turn from "./components/Turn";
import Workspace from "./components/Workspace";
import FeaturesList from "./components/FeaturesList";
import Why from "@/components/reusables/Why";
import PeopleReview from "@/components/home/PeopleReview";
import UseCases from "./components/UseCases";
import { Power } from "lucide-react";
import PowerBiCTA from "./components/PowerBiCTA";
import PeoplesChoice from "@/components/home/PeoplesChoice";
import FeatureAccordian from "./components/FeatureAccordian";


export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Power BI in Nepal | Official Microsoft Partner – Nest Nepal",
  keywords:
    "microsoft fabric, power bi, power bi download, microsoft power bi, nest nepal microsoft partner, microsoft kathmandu, official microsoft partner nepal, power bi dashboard, power bi filter pane., ms power bi, power bi pricing, power bi server, power bi alternatives, power bi architecture, power bi features, power bi premium, power bi consulting, power bi pro, data science applications, data analytics tools, dax queries, power pivot, real-time analytics, sass, risk management, data visualization, data analysis expressions, big data analytics, data visualization dashboard, data analytics tools tableau, data analytics job in nepal, iot data analytics, advanced data analytics, microsoft planner power bi, power bi supply chain dashboard, power bi license cost, power bi microsoft teams, microsoft power bi for mac, power bi report server, power bi custom visuals, power bi workspace, python and data science, python for data analysis, data science in nepal, python and data science, pipeline in data science, health care data analytics, bi and data analytics, sql server analysis as services, project performance monitoring, data management and visualization, best data visualization tools, data analysis and visualization, ai data visualization, excel data visualization, business intelligence vs data analytics, open source data visualization tools like tableau, data visualization in data science",
  description:
    "Nest Nepal brings Power BI to your business with official licenses, seamless integration, and expert analytics support. Empower your data journey today.",
  alternates: {
    canonical: "microsoft-power-bi-in-nepal/",
  },

  openGraph: {
    title: "Power BI in Nepal | Official Microsoft Partner – Nest Nepal",
    description:
      "Nest Nepal brings Power BI to your business with official licenses, seamless integration, and expert analytics support. Empower your data journey today.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "microsoft-power-bi-in-nepal/",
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
      {/* <Data /> */}
      {/* <BeginJourney /> */}
      {/* <Complete /> */}
      {/* <Transform /> */}
      {/* <Workspace /> */}
      {/* <Defender /> */}
      {/* <Turn /> */}
      <FeatureAccordian />
      <UseCases />
      <PowerBiCTA />
      <FeaturesList />
      <PeoplesChoice bgImage="/revamp/microsoft-powerbi/powerbigradient.png" />
      <Why />
      <FAQS />
      {/* <Collaborate /> */}
      <Footer />
    </div>
  );
};

export default page;
