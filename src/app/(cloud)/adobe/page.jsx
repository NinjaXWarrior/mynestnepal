import RecentBlogs from "@/components/home/RecentBlogs";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import CustomizedSolution from "../../../components/reusables/CustomizedSolution";
import AdobeProducts from "./component/AdobeProducts";
import Explore from "./component/explore";
import FAQ from "./component/faq";
// import Guarantee from "./component/guarantee";
import Hero from "./component/Hero";
import Why from "./component/why";
import Workspace from "./component/workspace";
import Guarantee from "@/components/reusables/Guarantee";
function page() {
  return (
    <div>
      <Header />
      <Hero />
      <AdobeProducts />
      <CustomizedSolution />
      <Explore />
      {/* <Guarantee /> */}
      <Guarantee />
      <Workspace />
      {/* <Features/> */}
      {/* <Plan/> */}
      {/* <Workspace/> */}
      {/* <Blogs /> */}
      <RecentBlogs hiddenTitle={true} />
      <Why />
      <FAQ />
      {/* <Adobe/> */}
      <Footer />
    </div>
  );
}

export default page;
