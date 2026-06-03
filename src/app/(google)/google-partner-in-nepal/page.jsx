import Testimonials from "@/components/home/Testimonials";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import Why from "@/components/reusables/Why";
import TopHeader from "@/components/TopHeader";
import AccessResources from "./components/AccessResources";
import EmpowerTeam from "./components/EmpowerTeam";
import FAQS from "./components/FAQS";
import Functionality from "./components/Functionality";
import GoogleCloudServices from "./components/GoogleCloudServices";
import GoogleMarquee from "./components/GoogleMarquee";
import Hero from "./components/Hero";
import SEOSchema from "./components/SEOSchema";
import Services from "./components/Services";
import WhyGoogle from "./components/WhyGoogle";
import Workspace from "./components/Workspace";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Google Partner in Nepal | Workspace & Cloud Solutions | Nest Nepal",
  keywords:
    "google partner nepal, google cloud, google workspace in nepal, gsuite in nepal, gsuite sign up, gsuites pricing, login gsuite,​ google workspace reseller nepal, buy google workspace in nepal, nest nepal google partner, google cloud partner, gcp nepal, google cloud services, google cloud solutions, google cloud reseller, google cloud consultant, google cloud certified partner, google cloud migration nepal, google cloud partner kathmandu, gcp pricing, gcp cloud storage, google cloud console, google cloud platform, google cloud storage, google cloud billing, google cloud hosting, google cloud 1tb price, google cloud networking, google cloud hosting wordpress, google cloud server pricing, google developer console cloud, google cloud cpanel hosting, google cloud console in nepal, google cloud platform in nepal, google cloud hosting in nepal, google cloud services in nepal, google cloud platform for business, google cloud company in nepal, authorized gsuite reseller in nepal, authorized google workspace reseller in nepal",
  description:
    "Get Google Workspace and Google Cloud solutions in Nepal with expert deployment, migration, licensing, and local support from your trusted Google Partner.",
  alternates: {
    canonical: "google-partner-in-nepal/",
  },

  openGraph: {
    title: "Google Partner in Nepal | Buy Google Workspace & GCP Service",
    description:
      "As an authorized Google Partner in Nepal, Nest Nepal delivers tailored Google Cloud solutions—Workspace setup, Console services, migration & 24/7 expert support.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "google-partner-in-nepal/",
  },
};

const page = () => {
  return (
    <main>

      <TopHeader />
      <Header />
      <SEOSchema />
      <Hero />
      <GoogleMarquee />
      <Services />
      <AccessResources />
      <GoogleCloudServices />
      <Functionality />
      <WhyGoogle />
      <Workspace />
      <EmpowerTeam />
      <Testimonials />
      <Why />
      {/* <FAQS /> */}
      <Footer />
    </main>
  );
};

export default page;
