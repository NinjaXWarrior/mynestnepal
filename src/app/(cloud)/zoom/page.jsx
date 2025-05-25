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
import Testimonials from "@/components/home/Testimonials";
import { Suspense } from "react";
import SEOSchema from "./component/SEOSchema";
import SEOScript from "./component/SEOScript";
import RecentBlogs from "@/components/home/RecentBlogs";
import Functionality from "./component/Functionality";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Zoom Pro License in Nepal |  Official Zoom Reseller",
  keywords:
    "zoom free download, zoom meet, zoom pro, zoom authorized reseller nepal, nest nepal zoom services, nest nepal zoom plans, local zoom support in nepal, zoom reseller in kathmandu, zoom partner kathmandu, zoom subscription in nepal, zoom reseller in nepal, zoom in nepal price, zoom in nepal download, zoom in nepal app, get zoom pro license nepal, upgrade zoom plan in nepal, zoom subscription plans, zoom video conferencing, zoom cloud meetings, download zoom for pc, zoom collaboration tools nepal, zoom enterprise solutions nepal, zoom integration services nepal, cost of zoom video conferencing, 4k video conferencing zoom, zoom pro video conferencing​, zoom upgrade to 500 participants. zoom cloud meetings download for laptop, teams and zoom video conferencing, zoom video conferencing pricing, alternatives to zoom for video conferencing​",
  description:
    "Upgrade to Zoom Pro, Business, and even Large Meetings in Nepal. Fast setup, local support, and seamless collaboration—powered by Nest Nepal. Get started today!",
  alternates: {
    canonical: "zoom/",
  },

  openGraph: {
    title: "Zoom Pro License in Nepal |  Official Zoom Reseller",
    description:
      "Upgrade to Zoom Pro, Business, and even Large Meetings in Nepal. Fast setup, local support, and seamless collaboration—powered by Nest Nepal. Get started today!",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "zoom/",
  },
};

function page() {
  return (
    <Suspense>
      <Header />
      <SEOScript />
      <SEOSchema />
      <Hero />
      <TrustedBy />
      <HostingPlans />
      <Functionality />
      <Testimonials />
      {/* <Plan /> */}
      <CustomizedSolution />
      <Workspace />
      <RecentBlogs />
      <Why />
      <FAQS />
      <Footer />
    </Suspense>
  );
}

export default page;
