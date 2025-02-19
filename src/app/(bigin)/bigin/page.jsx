import Testimonials from "@/components/home/Testimonials";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import CustomizedSolution from "./components/CustomizedSolution";
import Star from "./components/Star";
import TheNestStandard from "./components/TheNestStandard";
import Why from "./components/Why";
import BiginBenefits from "./components/BiginBenefits";
import FAQS from "./components/FAQS";
import Hero from "./components/Hero";
import OurPlan from "./components/OurPlan";
import Plan from "./components/Plan";
import Workspace from "./components/Workspace";

function page() {
  return (
    <div>
      <Header />
      <Hero />
      <div className="bg-gradient-to-b from-[#0ECA6D] via-[#0ECA1B1A] to-[#0ECA1B0D]">
        <Star />
        <OurPlan />
      </div>
      <CustomizedSolution />
      <Testimonials />
      <Plan />
      <TheNestStandard />
      <Workspace />
      <BiginBenefits />
      <Why />
      <FAQS />
      <Footer />
    </div>
  );
}

export default page;
