import HostingPlans from "./components/HostingPlans";
import FAQS from "./components/FAQS";
import SEOScript from "./components/SEOScript";
import SEOSchema from "./components/SEOSchema";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";
import NewHero from "./components/NewHero";
import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import Guarantee from "@/components/reusables/Guarantee";
import Plan from "./components/Plan";
import Testimonials from "@/components/home/Testimonials";
import Star from "@/components/reusables/Star";
import Why from "@/components/reusables/Why";
import Workspace from "./components/Workspace";
import NewBenefit from "../nodejs-hosting-in-nepal/components/NewBenefit";
import Functionality from "./components/Functionality";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Tomcat Hosting in Nepal | Best Tomcat Hosting - Nest Nepal",
  keyword:
    "Tomcat Nepal, Java Hosting Nepal, Tomcat Hosting, Nepal Web Hosting, Tomcat Server, Java Tomcat Nepal, Tomcat VPS, Nepal Tomcat, Tomcat Cloud, Web Hosting Nepal, Tomcat Solutions, Tomcat Plans, Tomcat Services, Nepal Java Hosting, Tomcat Hosting Plan",
  description:
    "Buy Tomcat Hosting in Nepal from Nest Nepal and enjoy high-performance server capabilities. Get affordable prices and reliable service for your web applications.",
  alternates: {
    canonical: "tomcat-hosting-in-nepal/",
  },

  openGraph: {
    title: "Tomcat Hosting in Nepal | Best Tomcat Hosting - Nest Nepal",
    description:
      "Buy Tomcat Hosting in Nepal from Nest Nepal and enjoy high-performance server capabilities. Get affordable prices and reliable service for your web applications.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "tomcat-hosting-in-nepal/",
  },
};

export default async function page() {
  return (
    <>
      <Header />
      <SEOScript />
      <SEOSchema />
      <NewHero />
      <Star />
      <HostingPlans />
      <Functionality />
      <Testimonials />
      {/* <Plan /> */}
      <CustomizedSolution />
      <Workspace />
      <Guarantee />
      <NewBenefit title={"Benefits of Tomcat Hosting"} />
      <Why />
      <FAQS />
      <Footer />
    </>
  );
}
