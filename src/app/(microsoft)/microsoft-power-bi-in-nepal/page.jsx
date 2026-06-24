import PeoplesChoice from "@/components/home/PeoplesChoice";
import TrustedBy from "@/components/home/TrustedBy";

import Header from "@/components/layout/header/Header";
import Why from "@/components/reusables/Why";
import FAQS from "./components/FAQS";
import FeatureAccordian from "./components/FeatureAccordian";
import FeaturesList from "./components/FeaturesList";
import Hero from "./components/Hero";
import Plans from "./components/Plans";
import PowerBiCTA from "./components/PowerBiCTA";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import UseCases from "./components/UseCases";
import TopHeader from "@/components/TopHeader";
import ComparisonPlansTable from "./components/ComparisonPlansTable";
import { Suspense } from "react";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Power BI in Nepal | Business Intelligence & Analytics | Nest Nepal ",
  keywords:
    "Microsoft Power BI in Nepal, microsoft fabric, power bi, power bi download, microsoft power bi, nest nepal microsoft partner, microsoft kathmandu, official microsoft partner nepal, power bi dashboard, power bi filter pane., ms power bi, power bi pricing, power bi server, power bi alternatives, power bi architecture, power bi features, power bi premium, power bi consulting, power bi pro, data science applications, data analytics tools, dax queries, power pivot, real-time analytics, sass, risk management, data visualization, data analysis expressions, big data analytics, data visualization dashboard, data analytics tools tableau, data analytics job in nepal, iot data analytics, advanced data analytics, microsoft planner power bi, power bi supply chain dashboard, power bi license cost, power bi microsoft teams, microsoft power bi for mac, power bi report server, power bi custom visuals, power bi workspace, python and data science, python for data analysis, data science in nepal, python and data science, pipeline in data science, health care data analytics, bi and data analytics, sql server analysis as services, project performance monitoring, data management and visualization, best data visualization tools, data analysis and visualization, ai data visualization, excel data visualization, business intelligence vs data analytics, open source data visualization tools like tableau, data visualization in data science",
  description:
    "Transform raw business data into useful insights with Power BI in Nepal. Get dashboards, reports, visual data charts, and 24/7 local support.",
  alternates: {
    canonical: "microsoft-power-bi-in-nepal/",
  },

  openGraph: {
    title: "Power BI in Nepal | Official Microsoft Partner – Nest Nepal",
    description:
      "Transform raw business data into useful insights with Power BI in Nepal. Get dashboards, reports, visual data charts, and 24/7 local support.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "microsoft-power-bi-in-nepal/",
  },
};

const page = () => {
  return (
<<<<<<< Updated upstream
    <div className="bg-linear-to-b from-[#F5F0E5]/50 to-[#F5F0E5]/50">
      <TopHeader bgColor="bg-linear-to-r from-[#1A326D] to-[#045DC3]" />
=======
    <div className="bg-gradient-to-b from-[#F5F0E5]/50 to-[#F5F0E5]/50">
      <TopHeader bgColor="bg-gradient-to-r from-[#1A326D] to-[#045DC3]" />
>>>>>>> Stashed changes
      <Header />
      <SEOScript />
      <SEOSchema />
      <Hero />
      <TrustedBy />
      <Plans />
      <FeatureAccordian />
      <UseCases />
      <Suspense>

      <ComparisonPlansTable />
      </Suspense>
      <PowerBiCTA />
      <FeaturesList />
      <PeoplesChoice bgImage="/revamp/microsoft-powerbi/powerbigradient.png" />
      <Why />
      <FAQS />
    </div>
    );
};

export default page;
