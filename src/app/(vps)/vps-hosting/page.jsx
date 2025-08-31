import FAQS from "./components/FAQS";
import HostingPlans from "./components/HostingPlans";
import SEOScript from "./components/SEOScript";
import SEOSchema from "./components/SEOSchema";

import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";
import NewHero from "./components/NewHero";
import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import WebHostingBenefit from "@/components/reusables/Webhostingbenefit";
import Guarantee from "@/components/reusables/Guarantee";
import TheNestStandard from "@/components/reusables/TheNestStandard";
import Star from "@/components/reusables/Star";
import Why from "@/components/reusables/Why";
import Plan from "./components/Plan";
import Workspaces from "./components/Workspace";
import Testimonials from "@/components/home/Testimonials";
import Choose from "@/components/reusables/Choose";
import NextHero from "./components/NextHero";
import Functionality from "./components/Functionality";
import GlobalVPS from "./components/GlobalVPS";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Cheap Cloud VPS Hosting in Nepal - Nest Nepal",
  keywords:
    "vps hosting in nepal, vps in nepal, vps hosting, vps host nepal, buy vps in nepal, buy server in nepal, cloud server nepal, cloud nepal",
  description:
    "Buy VPS hosting in Nepal with Nest Nepal. We provide cheap yet #1 quality VPS hosting in Nepal with full root access, nvme-SSD disks, dedicated IPv4 & free control panel.",
  alternates: {
    canonical: "vps-hosting/",
  },

  openGraph: {
    title: "Buy Cheap Cloud VPS Hosting in Nepal - Nest Nepal",
    description:
      "Buy VPS hosting in Nepal with Nest Nepal. We provide cheap yet #1 quality VPS hosting in Nepal with full root access, nvme-SSD disks, dedicated IPv4 & free control panel.",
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
      {/* <Plan /> */}
      <Choose />
      <TheNestStandard />
      <Workspaces />
      <Guarantee />
      {/* <WebHostingBenefit
        title={"Benefits of Global VPS Hosting with Nest Nepal"}
      /> */}
      <GlobalVPS />
      <Why />
      <FAQS />
      <Footer />
    </>
  );
}
