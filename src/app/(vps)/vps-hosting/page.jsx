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

  title: "Fast & Secure VPS Hosting Nepal | Global Cloud Servers | Nest Nepal",
  keywords:
    "vps hosting in nepal, international vps hosting nepal, nest nepal vps hosting, best vps provider in nepal, cheap vps hosting nepal, buy vps server in nepal with dedicated ip, vps with root access nepal, cloud vps hosting nepal, reliable vps hosting, fast and secure nepal based virtual servers, linux vps, nvme vps, ssd vps server, vps ssd, linux cloud vps, cheap vps with cpanel, server uptime guarantee, data center in nepal, cloud data center, nepali hosting company, local server ip, nepal based server price, nepal vps server price, offshore vps hosting nepal, best cloud hosting in nepal, managed vps hosting nepal, unmanaged vps hosting nepal, cheap offshore vps nepal, vps hosting with ddos protection, scalable vps hosting nepal, affordable vps hosting nepal, high performance vps hosting nepal, local web server linux, windows virtual private server hosting",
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
