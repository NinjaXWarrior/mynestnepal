import FAQS from "./components/FAQS";
import HostingPlans from "./components/HostingPlans";
import SEOScript from "./components/SEOScript";
import SEOSchema from "./components/SEOSchema";

import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";
import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import Guarantee from "@/components/reusables/Guarantee";
import TheNestStandard from "@/components/reusables/TheNestStandard";
import Star from "@/components/reusables/Star";
import Why from "@/components/reusables/Why";
import Workspaces from "./components/Workspace";
import Testimonials from "@/components/home/Testimonials";
import Choose from "@/components/reusables/Choose";
import NextHero from "./components/NextHero";
import Functionality from "./components/Functionality";
import GlobalVPS from "./components/GlobalVPS";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Fast & Secure VPS Hosting Nepal | Global Cloud Servers | Nest Nepal",
  keywords:
    "vps hosting in nepal, vps in nepal, vps hosting, vps host nepal, buy vps in nepal, buy server in nepal, cloud server nepal, cloud nepal",
  description:
    "Host globally with Nest Nepal VPS. Access international & Nepal-based servers, Linux & Windows options, root access, uptime guarantee & 24/7 expert support.",
  alternates: {
    canonical: "vps-hosting/",
  },

  openGraph: {
    title:
      "Fast & Secure VPS Hosting Nepal | Global Cloud Servers | Nest Nepal",
    description:
      "Host globally with Nest Nepal VPS. Access international & Nepal-based servers, Linux & Windows options, root access, uptime guarantee & 24/7 expert support.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "vps-hosting/",
  },
};

export default async function page() {
  return (
    <>
      <Header />
      <SEOScript />
      <SEOSchema />
      <NextHero />
      <Star />
      <HostingPlans />
      <Functionality />
      <Testimonials />
      <CustomizedSolution />
      <Choose />
      <TheNestStandard />
      <Workspaces />
      <Guarantee />
      <GlobalVPS />
      <Why />
      <FAQS />
      <Footer />
    </>
  );
}
