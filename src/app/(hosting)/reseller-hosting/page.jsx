import FAQS from "./components/FAQS";
import HostingPlans from "./components/HostingPlans";
import SEOScript from "./components/SEOScript";
import SEOSchema from "./components/SEOSchema";
import Comparision from "./components/Comparison";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";
import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import Guarantee from "@/components/reusables/Guarantee";
import TheNestStandard from "@/components/reusables/TheNestStandard";
import Plan from "./components/Plan";
import Testimonials from "@/components/home/Testimonials";
import Star from "@/components/reusables/Star";
import Why from "@/components/reusables/Why";
import Workspace from "./components/Workspace";
import NextHero from "./components/NextHero";
import WebBenefit from "@/components/reusables/WebBenefit";
import TrustedBy from "@/components/home/TrustedBy";
import AboutStats from "@/components/home/AboutStats";
import PeoplesChoice from "@/components/home/PeoplesChoice";
// import WebHostingBenefit from "@/components/reusables/WebHostingBenefit";
export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Reseller Hosting in Nepal | cPanel Reseller | Nest Nepal",
  keywords:
    "reseller hosting nepal, whm cpanel, reseller hosting in nepal, cloud reseller hosting, reseller web hosting",
  description:
    "Get the best reseller hosting in Nepal with free and unlimited cPanel/WH with super fast nvme-SSD & a free Domain name.",
  alternates: {
    canonical: "reseller-hosting/",
  },

  openGraph: {
    title: "Buy Reseller Hosting in Nepal | cPanel Reseller | Nest Nepal",
    description:
      "Get the best reseller hosting in Nepal with free and unlimited cPanel/WH with super fast nvme-SSD & a free Domain name.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "reseller-hosting/",
  },
};

export default async function page() {
  return (
    <>
      <Header />
      <SEOScript />
      <SEOSchema />
      <NextHero />
      <TrustedBy />
      <Star />
      <HostingPlans />
      <AboutStats />
      <PeoplesChoice />
      <Testimonials />
      <CustomizedSolution />
      <Comparision />
      <Plan />
      <TheNestStandard />
      <Workspace />
      <Guarantee />
      {/* <WebHostingBenefit title={"Benefits of Reseller Hosting"} /> */}
      <WebBenefit title={"Benefits of Reseller Hosting"} />
      <Why />
      <FAQS />
      <Footer />
    </>
  );
}
