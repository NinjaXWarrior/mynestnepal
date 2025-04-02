import FAQS from "./components/FAQS";
import Plans from "./components/Plans";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";

import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";
import NewHero from "./components/NewHero";
import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import Why from "@/components/reusables/Why";
import Blogs from "@/components/reusables/Blogs";
import Workspace from "./components/Workspace";
import TrustedBy from "@/components/home/TrustedBy";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Zoho Mail in Nepal | Authorized Reseller - Nest Nepal",
  description:
    "Buy Zoho Mail in Nepal at Rs. 149 per month from Nest Nepal. Get your Zoho Mail from Zoho Authorized Reseller in Nepal at an affordable price with 24/7 support.",
  keywords:
    "Zoho mail, zoho email, zoho mail nepal, zoho mail in nepal, zoho email nepal, zoho email in nepal, secure zoho email, email and collaboration, secure zoho mail and collaboration, zoho mail premium in nepal, zoho mail lite, zoho mail premium",
  alternates: {
    canonical: "zoho-mail/",
  },

  openGraph: {
    title: "Buy Zoho Mail in Nepal | Authorized Reseller - Nest Nepal",
    description:
      "Buy Zoho Mail in Nepal at Rs. 149 per month from Nest Nepal. Get your Zoho Mail from Zoho Authorized Reseller in Nepal at an affordable price with 24/7 support.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "zoho-mail/",
  },
};

export default async function page() {
  return (
    <>
      <Header />
      <SEOScript />
      <SEOSchema />
      <NewHero />
      <TrustedBy />
      <Plans />
      <CustomizedSolution />
      <Workspace />
      {/* <Blogs /> */}
      <Why />
      <FAQS />
      <Footer />
    </>
  );
}
