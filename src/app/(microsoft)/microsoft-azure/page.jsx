import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import Blogs from "@/components/reusables/Blogs";
import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import Guarantee from "@/components/reusables/Guarantee";
import Star from "@/components/reusables/Star";
import Why from "@/components/reusables/Why";
import FAQS from "./component/FAQS";
import MainHero from "./component/MainHero";
import Benefits from "./component/Benefits";
import Details from "./component/Details";

function page() {
  return (
    <>
      <Header />
      <MainHero />
      <Star />
      <Benefits />
      <CustomizedSolution />
      <Guarantee />
      <Details />
      <Blogs />
      <Why />
      <FAQS />
      <Footer />
    </>
  );
}

export default page;
