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
import Testimonials from "@/components/home/Testimonials";
import { Suspense } from "react";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Zoom Solutions with Nest Nepal - Authorized Zoom Partner",
  keywords:
    "buy zoom services in nepal, buy zoom solutions in nepal, zoom reseller in nepal, cheap zoom services in nepal, cheap zoom solutions in nepal, affordable zoom services in nepal, authorized zoom reseller in nepal, authorized zoom solutions reseller in nepal, zoom nepal, zoom for business nepal, best zoom provider nepal, zoom hosting nepal, secure online meetings nepal, remote work tools nepal, zoom subscription nepal",
  description:
    "Experience smooth & secure online meetings with Zoom. Get Nest Nepal's Zoom services with setup, support & more at an affordable price.",
  alternates: {
    canonical: "zoom/",
  },

  openGraph: {
    title: "Buy Zoom Solutions with Nest Nepal - Authorized Zoom Partner",
    description:
      "Experience smooth & secure online meetings with Zoom. Get Nest Nepal's Zoom services with setup, support & more at an affordable price.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "zoom/",
  },
};

function page() {
  return (
    <Suspense>
      <Header />
      <Hero />
      <TrustedBy />
      <HostingPlans />
      <Testimonials />
      <Plan />
      <CustomizedSolution />
      <Workspace />
      <Blogs />
      <Why />
      <FAQS />
      <Footer />
    </Suspense>
  );
}

export default page;
