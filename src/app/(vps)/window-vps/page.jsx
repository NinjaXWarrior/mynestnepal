import FAQS from "./components/FAQS";
import HostingPlans from "./components/HostingPlans";
import SEOScript from "./components/SEOScript";
import SEOSchema from "./components/SEOSchema";

import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";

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
import NewHero from "./components/NewHero";
import NextHero from "./components/NextHero";
import Functionality from "./components/Functionality";
import WindowVPS from "./components/WindowVPS";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy VPS Hosting in Nepal | Reliable, Secure, and High-Performance",
  keywords:
    "windows vps, windows vps server, windows vps in nepal, windows vps nepal, windows vps server in nepal, windows vps hosting in  nepal, windows vps hosting nepal, windows vps provider, vps os windows, cheap windows vps, cheap windows vps hosting, cheap windows vps server, windows 10 vps hosting",
  description:
    "Buy Windows VPS hosting in Nepal at Rs. 3475 per month from Nest Nepal. Get the best Windows VPS Server with dedicated CPU, RAM & storage with 24/7 Support.",
  alternates: {
    canonical: "window-vps/",
  },

  openGraph: {
    title: "Buy VPS Hosting in Nepal | Reliable, Secure, and High-Performance",
    description:
      "Buy Windows VPS hosting in Nepal at Rs. 3475 per month from Nest Nepal. Get the best Windows VPS Server with dedicated CPU, RAM & storage with 24/7 Support.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "window-vps/",
  },
};

export default async function page() {
  return (
    <>
      <Header />
      <SEOScript />
      <SEOSchema />
      {/* <NewHero /> */}
      <NextHero />
      <Star />
      <HostingPlans />
      <Functionality />
      <Testimonials />
      <CustomizedSolution />
      {/* <Plan /> */}

      {/* <Choose /> */}
      <TheNestStandard />
      <Workspaces />
      <Guarantee />
      {/* <WebHostingBenefit
        title={"Benefits of Windows VPS Hosting with Nest Nepal"}
      /> */}
      <WindowVPS />
      <Why />
      <FAQS />
      <Footer />
    </>
  );
}
