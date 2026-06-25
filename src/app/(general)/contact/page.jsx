import Header from "@/components/layout/header/Header";
import FAQS from "./components/FAQS";
import Hero from "./components/Hero";

import AboutStats from "@/components/home/AboutStats";
import PeoplesChoice from "@/components/home/PeoplesChoice";
import TrustedBy from "@/components/home/TrustedBy";
import ContactPlan from "./components/ContactPlan";
import EmailSpecific from "./components/EmailSpecific";
import TopHeader from "@/components/TopHeader";
import Why from "@/components/reusables/Why";
import AddressSection from "./components/Address";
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
      <TopHeader />
      <Header />
      <Hero />
      <TrustedBy />
      <ContactPlan />
      <EmailSpecific />
      {/* <Address /> */}
      {/* <CompanyStats /> */}
      <AddressSection />
      <PeoplesChoice
        trustedText="white"
        padding="py-18 mb-12 bg-[radial-gradient(186.47%_128.92%_at_50%_50%,#0953A8_0%,#042142_100%)] "
        textClassName={"text-white!"}
        bgImage="radial-gradient(186.47% 128.92% at 50% 50%, #0953A8 0%, #042142 100%)"
        showStats={true} />
      <Why />
    </>
  );
}
