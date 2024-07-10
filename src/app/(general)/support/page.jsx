import DeveloperSupport from "./components/DeveloperSupport";
import FAQS from "./components/FAQS";
import Hero from "./components/Hero";
import MeetOurExperts from "./components/MeetOurExperts";
import NeedHelp from "./components/NeedHelp";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Exceptional Support at Nest Nepal: We're Here to Help",
  keywords:
    "Exceptional Customer Support at Nest Nepal: We're Here to Assist You",
  description:
    "Experience top-notch customer support at Nest Nepal. Our dedicated team is ready to assist you with any questions or issues you may have. Contact us for prompt and reliable solutions.",
  alternates: {
    canonical: "support/",
  },

  openGraph: {
    title: "Exceptional Support at Nest Nepal: We're Here to Help",
    description:
      "Experience top-notch customer support at Nest Nepal. Our dedicated team is ready to assist you with any questions or issues you may have. Contact us for prompt and reliable solutions.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "support/",
  },
};

export default async function page() {
  return (
    <>
      <Header />
      <Hero />
      <DeveloperSupport />
      <MeetOurExperts />
      <FAQS />
      <Footer />
      {/* <NeedHelp /> */}
    </>
  );
}
