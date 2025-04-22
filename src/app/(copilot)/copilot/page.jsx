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

function page() {
  return (
    <>
      <Header />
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
