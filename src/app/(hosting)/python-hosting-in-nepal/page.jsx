import HostingPlans from "./components/HostingPlans";
import Comparison from "./components/Comparison";
import FAQS from "./components/FAQS";
import SEOScript from "./components/SEOScript";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";

import Testimonials from "@/components/home/Testimonials";
import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import Guarantee from "@/components/reusables/Guarantee";
import Star from "@/components/reusables/Star";
import Why from "@/components/reusables/Why";
import Plan from "./components/Plan";
import Workspaces from "./components/Workspace";
import NewHero from "./components/NewHero";
import NewBenefit from "./components/NewBenefit";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Python Hosting in Nepal | Django Hosting - Nest Nepal",
  keywords:
    "Python hosting in Nepal, web hosting, server hosting, Python web applications, Django Hosting in Nepal, Django web hosting, Django host, Flask, WSGI, Python hosting plans, Python hosting providers, reliable hosting, fast hosting, affordable hosting",
  description:
    "Buy the best Python hosting in Nepal | Django hosting in Nepal with nvme-SSD space, free ssl, unlimited websites, & instant provisioning.",
  alternates: {
    canonical: "python-hosting-in-nepal/",
  },

  openGraph: {
    title: "Python Hosting in Nepal | Django Hosting - Nest Nepal",
    description:
      "Buy the best Python hosting in Nepal | Django hosting in Nepal with nvme-SSD space, free ssl, unlimited websites, & instant provisioning.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "python-hosting-in-nepal/",
  },
};

export default async function page() {
  return (
    <>
      <Header />
      <SEOScript />
      <NewHero />
      <Star />
      <HostingPlans />
      <Testimonials />
      <CustomizedSolution />
      <Plan />
      <Comparison />
      <Workspaces />
      <Guarantee />
      <NewBenefit />
      <Why />
      <FAQS />
      <Footer />
    </>
  );
}
