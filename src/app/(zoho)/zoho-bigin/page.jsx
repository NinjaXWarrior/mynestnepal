import Testimonials from "@/components/home/Testimonials";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import Star from "@/components/reusables/Star";

import BiginBenefits from "./components/BiginBenefits";
import CustomizedSolution from "./components/CustomizedSolution";
import FAQS from "./components/FAQS";
import Hero from "./components/Hero";
import HostingPlans from "./components/HostingPlans";
import ImageCards from "./components/ImageCards";
import OurPlan from "./components/OurPlan";
import TheNestStandard from "./components/TheNestStandard";
import Why from "./components/Why";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import Functionality from "./components/Functionality";
import PeoplesChoice from "@/components/home/PeoplesChoice";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Bigin CRM | Simple & Easy-To-Use CRM by Zoho in Nepal",
  keywords:
    "simple crm, crm pricing, crm for startups, bigin login, bigin zoho, bigin crm, bigin dashboard, nest nepal zoho services, nest nepal zoho support, zoho alternatives free, zoho bigin crm nepal, zoho bigin pricing nepal, zoho bigin services kathmandu, zoho partner kathmandu, zoho distributor kathmandu, zoho partners, zoho alternatives, zoho mail, zoho workspace, affordable crm for startups in nepal, zoho authorized partner nepal, best crm for nepali businesses, simple mobile crm, simple crm system, zoho authorized partners, zoho consulting partner, best sales crm for startups​, official zoho reseller nepal.",
  description:
    "Nest Nepal is an authorized Zoho Bigin CRM partner in Nepal. Get local support, expertise, and scalable CRM solutions for your growing business today.",
  alternates: {
    canonical: "zoho-bigin/",
  },

  openGraph: {
    title: "Bigin CRM | Simple & Easy-To-Use CRM by Zoho in Nepal",
    description:
      "Nest Nepal is an authorized Zoho Bigin CRM partner in Nepal. Get local support, expertise, and scalable CRM solutions for your growing business today.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "zoho-bigin/",
  },
};

function page() {
  return (
    <div>
      <Header />
      <SEOScript />
      <SEOSchema />
      <Hero />
      <div className="bg-gradient-to-b from-[#0ECA6D] from-[20%] via-[#0ECA1B1A] to-[#FFFFFF] my-12 xl:my-0 overflow-hidden">
        <Star />
        <HostingPlans />
        <OurPlan />
        <CustomizedSolution />
      </div>
      <Functionality />
      <Testimonials />
      <TheNestStandard />
      <ImageCards />
      <BiginBenefits />
      <PeoplesChoice/>
      <Why />
      <FAQS />
      <Footer />
    </div>
  );
}

export default page;
