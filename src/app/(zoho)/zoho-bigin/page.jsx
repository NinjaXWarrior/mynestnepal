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
import Plan from "./components/Plan";
import TheNestStandard from "./components/TheNestStandard";
import Why from "./components/Why";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import Functionality from "./components/Functionality";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Get Bigin by Zoho in Nepal | Authorized Zoho Partner",
  keywords:
    "bigin nepal, bigin zoho nepal, bigin in nepal, bigin by zoho services in nepal, zoho alternatives nepal, zoho in nepal, zoho services in nepal, zoho partner nepal, beginner crm nepal, zoho reseller nepal, bigin reseller nepal, simple crm nepal, powerful crm nepal, crm for small businesses in nepal, crm for microbusinesses in nepal, crm for startups in nepal, simplified crm, cost-effective crm nepal, user-friendly crm in nepal, entry-level crm in nepal, small business crm in nepal, crm set up in nepal, best crm for startup in nepal",
  description:
    "Looking for a simple CRM setup in Nepal? Bigin by Zoho is perfect for your startup business. Simplify your sales, track your leads & automate your workflows. Get expert setup & support from Nest Nepal today.",
  alternates: {
    canonical: "zoho- bigin/",
  },

  openGraph: {
    title: "Get Bigin by Zoho in Nepal | Authorized Zoho Partner",
    description:
      "Looking for a simple CRM setup in Nepal? Bigin by Zoho is perfect for your startup business. Simplify your sales, track your leads & automate your workflows. Get expert setup & support from Nest Nepal today.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "zoho- bigin/",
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
      {/* <Plan /> */}
      <TheNestStandard />
      <ImageCards />
      <BiginBenefits />
      <Why />
      <FAQS />
      <Footer />
    </div>
  );
}

export default page;
