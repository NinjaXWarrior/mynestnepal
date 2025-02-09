
import Hero from "./component/hero"
import Blogs from "../../../components/reusables/Blogs"
import Chat from "./component/chat"
import Faq from "./component/faq"
import Features from "./component/features"
import Guarantee from "./component/guarantee"
import Plan from "./component/plan"
import Star from "./component/star"
import Tec from "./component/tec"
import Work from "./component/workspace"
import Why from "./component/why"
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";
function page() {
  return (
    <div>
      {/* <Header />
      <Hero /> */}
      <Star />
      {/* <Features />
      <Plan />
      <Chat />
      <Tec />
      <Guarantee />
      <Work />
      <Blogs />
      <Why />
      <Faq />
      <Footer /> */}
    </div>
  );
}

export default page;
