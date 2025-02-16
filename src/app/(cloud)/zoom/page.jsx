import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import Blogs from "@/components/reusables/Blogs";
import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import Star from "@/components/reusables/Star";
import Why from "@/components/reusables/Why";
import FAQS from "./component/FAQS";
import Hero from "./component/Hero";
import Plan from "./component/Plan";
import Workspace from "./component/Workspace";
import TrustedBy from "@/components/home/TrustedBy";
import HostingPlans from "./component/HostingPlans";
import Testimonials from "@/components/home/Testimonials";
import { Suspense } from "react";

function page() {
  return (
    <Suspense>
      <Header />
      <Hero />
      <TrustedBy />
      <HostingPlans />
      <Testimonials />
      <Plan />
      <CustomizedSolution />
      <Workspace />
      <Blogs />
      <Why />
      <FAQS />
      <Footer />
    </Suspense>
  );
}

export default page;
