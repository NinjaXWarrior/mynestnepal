import Header from "@/components/layout/header/Header";
import FAQS from "./components/FAQS";
import Hero from "./components/Hero";
import Footer from "@/components/layout/footer";
import CompanyStats from "@/components/home/CompanyStats";
import ContactPlan from "./components/ContactPlan";
import EmailSpecific from "./components/EmailSpecific";
import Address from "./components/Address";
import TrustedBy from "@/components/home/TrustedBy";
import PeoplesChoice from "@/components/home/PeoplesChoice";
import AboutStats from "@/components/home/AboutStats";
export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Contact Us - Nest Nepal | Best Hosting in Nepal",
  description:
    "Contact our support team, we're here 24/7 for your service. Reach out with your questions, concerns and challenges. Or just to say hi. We’ll be happy to chat and help.",
  keywords:
    "Contact Nest Nepal, web hosting support, inquiry, customer service, Nepal hosting company, contact information",
  alternates: {
    canonical: "contact/",
  },

  openGraph: {
    title: "Contact Us - Nest Nepal | Best Hosting in Nepal",
    description:
      "Contact our support team, we're here 24/7 for your service. Reach out with your questions, concerns and challenges. Or just to say hi. We’ll be happy to chat and help.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "contact/",
  },
};

export default async function page() {
  return (
    <>
      <Header />
      <Hero />
      <TrustedBy />
      <ContactPlan />
      <EmailSpecific />
      {/* <Address /> */}
      {/* <CompanyStats /> */}
      <AboutStats />
      <PeoplesChoice />
      <FAQS />
      <Footer />
    </>
  );
}
