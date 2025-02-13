import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import Blogs from "@/components/reusables/Blogs";
import Chat from "@/components/reusables/chat";
import Guarantee from "@/components/reusables/Guarantee";
import Star from "@/components/reusables/Star";
import Why from "@/components/reusables/Why";
import FAQS from "./component/FAQS";
import Hero from "./component/Hero";
import Plan from "./component/Plan";
import Workspace from "./component/Workspace";
import TrustedBy from "@/components/home/TrustedBy";

function page() {
  return (
    <>
      <Header />
      <Hero />
      <TrustedBy />
      {/* <Star /> */}
      <Plan />
      <Chat />
      <Guarantee />
      <Workspace />
      <Blogs />
      <Why />
      <FAQS />
      <Footer />
    </>
  );
}

export default page;
