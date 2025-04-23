import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import Why from "@/components/reusables/Why";
import FAQS from "./component/FAQS";
import Hero from "./component/Hero";
import Plan from "./component/Plan";
import Workspace from "./component/Workspace";
import TrustedBy from "@/components/home/TrustedBy";
import HostingPlans from "./component/HostingPlans";
import SEOScript from "./component/SEOScript";
import SEOSchema from "./component/SEOSchema";
import RecentBlogs from "@/components/home/RecentBlogs";
import ZohoBenefits from "./component/ZohoBenefits";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Zoho CRM in Nepal | Authorized Zoho Partner",
  keywords:
    "zoho crm in nepal, zoho crm services nepal, zoho crm solutions nepal, zoho mail in nepal, zoho drive, zoho hosting in nepal, zoho crm nepal pricing, zoho crm for sales nepal, zoho reseller in nepal, zoho products reseller nepal, authorized zoho reseller nepal, zoho subscription nepal, zoho crm, customer management system, lead management system, automating workflows, process management system, tools integration, zoho crm download, zoho crm marketplace, zoho crm tool",
  description:
    "Looking for a CRM that will seamlessly automate your business? Get Nest Nepal's Zoho CRM Solution today at an affordable price.",
  alternates: {
    canonical: "zoho-crm/",
  },

  openGraph: {
    title: "Buy Zoho CRM in Nepal | Authorized Zoho Partner",
    description:
      "Looking for a CRM that will seamlessly automate your business? Get Nest Nepal's Zoho CRM Solution today at an affordable price.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "zoho-crm/",
  },
};

function page() {
  return (
    <>
      <Header />
      <SEOScript />
      <SEOSchema />
      <Hero />
      <TrustedBy />
      <HostingPlans />
      {/* <Plan /> */}
      <ZohoBenefits />
      <CustomizedSolution />
      <Workspace />
      <RecentBlogs />
      <Why />
      <FAQS />
      <Footer />
    </>
  );
}

export default page;
