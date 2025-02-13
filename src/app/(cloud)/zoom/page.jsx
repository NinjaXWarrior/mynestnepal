import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import Blogs from "@/components/reusables/Blogs";
import Chat from "@/components/reusables/chat";
import Star from "@/components/reusables/Star";
import Why from "@/components/reusables/Why";
import FAQS from "./component/FAQS";
import Hero from "./component/Hero";
import Plan from "./component/Plan";
import Workspace from "./component/Workspace";

function page() {
  return (
    <>
      <Header />
      <Hero />
      <Star />
      <Plan />
      <Chat />
      <Workspace />
      <Blogs />
      <Why />
      <FAQS />
      <Footer />
    </>
  );
}

export default page;
