import HostingPlans from "./components/HostingPlans";
import Comparison from "./components/Comparison";
import FAQS from "./components/FAQS";
import SEOScript from "./components/SEOScript";
import SEOSchema from "./components/SEOSchema";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";
import NewHero from "./components/NewHero";
import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import Guarantee from "@/components/reusables/Guarantee";

import Star from "@/components/reusables/Star";
import Why from "@/components/reusables/Why";
import Workspace from "./components/Workspace";
import Testimonials from "@/components/home/Testimonials";
import NewBenefit from "./components/NewBenefit";
import Functionality from "./components/Functionality";
import TrustedBy from "@/components/home/TrustedBy";
import PeoplesChoice from "@/components/home/PeoplesChoice";
import AboutStats from "./components/AboutStats";
import NodeAccordion from "./components/NodeAccordion";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Nodejs Hosting in Nepal | Best Nodejs Hosting - Nest Nepal",
  keyword:
    "Python hosting in Nepal, web hosting, server hosting, Python web applications, Django Hosting in Nepal, Django web hosting, Django host, Flask, WSGI, Python hosting plans, Python hosting providers, reliable hosting, fast hosting, affordable hosting",
  description:
    "Deploy Node.js or MERN stack apps with Nest Nepal in minutes. Start with basic Node.js hosting and scale up to dedicated servers as your needs grow.",
  alternates: {
    canonical: "nodejs-hosting-in-nepal/",
  },

  openGraph: {
    title: "Nodejs Hosting in Nepal | Best Nodejs Hosting - Nest Nepal",
    description:
      "Deploy Node.js or MERN stack apps with Nest Nepal in minutes. Start with basic Node.js hosting and scale up to dedicated servers as your needs grow.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "nodejs-hosting-in-nepal/",
  },
};

export default async function page() {
  return (
    <>
      <Header />
      <SEOScript />
      <SEOSchema />
      <NewHero />
      <TrustedBy />
      {/* <Star /> */}
      <HostingPlans />
      <AboutStats />
      <PeoplesChoice />
      <NodeAccordion />
      <Workspace />
      <Functionality />
      {/* <Testimonials /> */}
      {/* <CustomizedSolution /> */}
      {/* <Comparison /> */}
      {/* <Guarantee /> */}
      {/* <NewBenefit title={"Benefits of NodeJS Hosting"} /> */}
      <Why />
      <FAQS />
      <Footer />
    </>
  );
}
