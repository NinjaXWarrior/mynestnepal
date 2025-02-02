import Hero from "./component/Hero";
import Plan from "./component/plan";
import Features from "./component/features";
import Blogs from "./component/blogs";
import Workspace from "./component/workspace";
import Adobe from "./component/AdobeProducts";
import Explore from "./component/explore";
import AdobeProducts from "./component/AdobeProducts";
import Chat from "./component/chat";
import Guarantee from "./component/guarantee";
import Why from "./component/why";
import FAQ from "./component/faq";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";
import RecentBlogs from "@/components/home/RecentBlogs";
function page() {
  return (
    <div>
      <Header />
      <Hero />
      <AdobeProducts />
      <Chat />
      <Explore />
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
