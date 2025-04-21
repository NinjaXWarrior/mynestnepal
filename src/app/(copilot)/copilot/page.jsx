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
import Scroll from "./components/Scroll";

function page() {
  return (
    <>
      <Header />
      <Hero />
      {/* <Star /> */}
      <CustomizedSolution />
      <Testimonials />
      <CopilotPlan />
      <TheNestStandard />
      <Workspace />
      {/* <Guarantee /> */}
      <CopilotBenefits />
      {/* <Scroll /> */}
      <Why />
      <FAQ />
      <Footer />
    </>
  );
}

export default page;
