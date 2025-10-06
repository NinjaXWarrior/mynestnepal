import React from "react";
import Hero from "./components/Hero";
import Star from "../../../components/reusables/Star";
import HostingPlans from "./components/HostingPlans";
import Functionality from "./components/Functionality";
import Testimonials from "@/components/home/Testimonials";
import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import Comparision from "./components/Comparision";
import TheNestStandard from "@/components/reusables/TheNestStandard";
import Workspace from "./components/Workspace";
import Guarantee from "@/components/reusables/Guarantee";
// import WebHostingBenefit from "@/components/reusables/WebHostingBenefit";
import Why from "@/components/reusables/Why";
import FAQS from "./components/FAQS";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import SEOScript from "./components/SEOScript";
import SEOSchema from "./components/SEOSchema";

const page = () => {
  return (
    <div>
      <Header />
      <SEOScript />
      <SEOSchema />
      <Hero />
      <Star />
      <HostingPlans />
      <Functionality />
      <Testimonials />
      <CustomizedSolution />
      <Comparision />
      <TheNestStandard />
      <Workspace />
      <Guarantee />
      {/* <WebHostingBenefit title={"Benefits of Cloud Hosting"} /> */}
      <Why />
      <FAQS />
      <Footer />
    </div>
  );
};

export default page;
