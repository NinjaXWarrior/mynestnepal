import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import Blogs from "@/components/reusables/Blogs";
import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import Why from "@/components/reusables/Why";
import FAQS from "./component/FAQS";
import Hero from "./component/Hero";
import Plan from "./component/Plan";
import Workspace from "./component/Workspace";
import TrustedBy from "@/components/home/TrustedBy";
import HostingPlans from "./component/HostingPlans";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Zoho CRM in Nepal - Best Reseller",
  keywords:
    "zoho crm in nepal, buy zoho crm in nepal, zoho crm reseller nepal, cheap zoho crm in nepal, authorized zoho crm reseller nepal, zoho crm price nepal, zoho crm subscription nepal",
  description:
    "Buy Zoho CRM in Nepal at the best price from Nest Nepal. Optimize your sales and customer engagement with Zoho CRM’s powerful automation and integrations, backed by 24/7 Support.",
  alternates: {
    canonical: "zoho-crm/",
  },

  openGraph: {
    title: "Buy Zoho CRM in Nepal - Best Reseller",
    description:
      "Buy Zoho CRM in Nepal at the best price from Nest Nepal. Optimize your sales and customer engagement with Zoho CRM’s powerful automation and integrations, backed by 24/7 Support.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "zoho-crm/",
  },
};

function page() {
  return (
    <>
      <Header />
      <Hero />
      <TrustedBy />
      <HostingPlans />
      <Plan />
      <CustomizedSolution />
      <Workspace />
      <Blogs />
      <Why />
      <FAQS />
      <Footer />
    </>
  );
}

export default page;
