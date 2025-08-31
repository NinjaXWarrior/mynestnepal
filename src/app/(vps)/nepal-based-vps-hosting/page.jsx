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
import NextHero from "./components/NextHero";
import Functionality from "./components/Functionality";
import LocalVPS from "./components/LocalVPS";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Fast & Reliable VPS Hosting in Nepal | Local Data Centers",
  keywords:
    "vps hosting in nepal, nest nepal vps hosting, nest nepal local vps, best vps provider in nepal, local vps hosting nepal, vps in nepal, linux vps, nvme vps, cheap vps, vps ssd, data center, local server ip, local web server linux, local web server, npm local server, linux cloud vps​, cloud data center, virtual private server, vps nepal based server price, cheap vps hosting nepal, free vps server linux, cheap linux vps hosting, cheap vps server hosting, reliable vps hosting, cheap vps with cpanel, cloud vps hosting nepal, vps with root access nepal, ssd vps server, best virtual private server, virtual private server hosting free, windows virtual private server hosting, data center in nepal, government integrated data center nepal, nepali hosting company, server uptime guarantee, 24/7 hosting support nepal, vps hosting for developers in nepal, buy vps server in nepal with dedicated ip, fast and secure nepal based virtual servers",
  description:
    "Upgrade to VPS in Nepal with cPanels, full root access, 99.9% uptime, and NVMe SSD. Enjoy fast setup, local IPs, and dedicated support from Nest Nepal today.",
  alternates: {
    canonical: "nepal-based-vps-hosting/",
  },

  openGraph: {
    title: "Fast & Reliable VPS Hosting in Nepal | Local Data Centers",
    description:
      "Upgrade to VPS in Nepal with cPanels, full root access, 99.9% uptime, and NVMe SSD. Enjoy fast setup, local IPs, and dedicated support from Nest Nepal today.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "nepal-based-vps-hosting/",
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
      <TheNestStandard />
      <Workspaces />
      <Guarantee />
      {/* <WebHostingBenefit
        title={"Benefits of Local VPS Hosting with Nest Nepal"}
      /> */}
      <LocalVPS />
      <Why />
      <FAQS />
      <Footer />
    </>
  );
}
