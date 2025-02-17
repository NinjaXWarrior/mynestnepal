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

  title: "Buy Zoom Subscription in Nepal - Best Reseller",
  keywords:
    "zoom in nepal, buy zoom in nepal, zoom subscription nepal, zoom reseller in nepal, cheap zoom in nepal, authorized zoom reseller nepal, zoom pro in nepal, zoom business in nepal",
  description:
    "Buy Zoom Subscription in Nepal at the best price from Nest Nepal. Get your Zoom Pro, Business, or Enterprise plan with 24/7 Support and hassle-free setup.",
  alternates: {
    canonical: "zoom/",
  },

  openGraph: {
    title: "Buy Zoom Subscription in Nepal - Best Reseller",
    description:
      "Buy Zoom Subscription in Nepal at the best price from Nest Nepal. Get your Zoom Pro, Business, or Enterprise plan with 24/7 Support and hassle-free setup.",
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
