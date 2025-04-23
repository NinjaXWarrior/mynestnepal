import React from "react";
import Hero from "./components/Hero";
import Star from "@/components/reusables/Star";
import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import Testimonials from "@/components/home/Testimonials";
import CopilotPlan from "./components/CopilotPlan";
import TheNestStandard from "@/components/reusables/TheNestStandard";
import Workspace from "./components/Workspace";
import Guarantee from "@/components/reusables/Guarantee";
import Why from "@/components/reusables/Why";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import CopilotBenefits from "./components/CopilotBenefit";
import FAQ from "./components/FAQS";
import Scroll from "./components/Plan";
import KickStart from "./components/KickStart";
import CodingAssistant from "./components/CodingAssistant";
import Solutions from "./components/Solutions";
import SEOScript from "./components/SEOScript";
import SEOSchema from "./components/SEOSchema";
export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Microsoft Copilot in Nepal for Businesses | AI for Microsoft",
  keywords:
    "copilot ai, microsoft copilot nepal, copilot pro, copilot for developers, microsoft partner in nepal, microsoft copilot reseller nepal, microsoft partner kathmandu, microsoft 365 nest nepal pricing, microsoft reseller nest nepal, nest nepal microsoft partner, microsoft 365, ai tools in nepal,, microsoft copilot features, copilot in teams, copilot code interpreter, ai tools for business, gpt integration, copilot in microsoft 365, ai in productivity software, microsoft ai assistant download, ai for microsoft office, microsoft copilot in word, bing ai, ms copilot nepal office, microsoft 365 copilot, copilot for excel 365, best ai tools for students, best ai tools for business, copilot in teams mobile, copilot developer license, microsoft copilot api key, microsoft 365 copilot download, copilot for work, microsoft copilot download for windows 10, free ai tools for productivity, copilot teams transcription, copilot in teams 365, microsoft copilot api documentation, copilot for developers free, microsoft copilot in word 365, copilot data analysis excel, buy microsoft copilot nepal, microsoft copilot for businesses in nepal, microsoft copilot subscription nepal, microsoft copilot for developers nepal, microsoft copilot for it companies nepal, microsoft copilot for startups in nepal, productivity tools for remote teams in nepal",
  description:
    "Empower your organization with Microsoft Copilot in Nepal. Enhance productivity, streamline development, and collaborate smarter with Nest Nepal. Get it today!",
  alternates: {
    canonical: "microsoft-copilot-in-nepal/",
  },

  openGraph: {
    title: "Microsoft Copilot in Nepal for Businesses | AI for Microsoft",
    description:
      "Empower your organization with Microsoft Copilot in Nepal. Enhance productivity, streamline development, and collaborate smarter with Nest Nepal. Get it today!",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "microsoft-copilot-in-nepal/",
  },
};

function page() {
  return (
    <>
      <Header />
      <SEOScript />
      <SEOSchema />
      <Hero />
      {/* <Star /> */}
      <Scroll />
      <KickStart />
      {/* <CopilotPlan /> */}
      {/* <TheNestStandard /> */}
      <Workspace />
      <CodingAssistant />
      <Testimonials />
      {/* <Guarantee /> */}
      {/* <CopilotBenefits /> */}
      {/* <Why /> */}
      <Solutions />
      <FAQ />
      <Footer />
    </>
  );
}

export default page;
