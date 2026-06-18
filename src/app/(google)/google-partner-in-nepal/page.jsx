
import Header from "@/components/layout/header/Header";
import Why from "@/components/reusables/Why";
import TopHeader from "@/components/TopHeader";
import Benefits from "./components/Benefits";
import GoogleCloudPlans from "./components/GoogleCloudPlans";
import NewHero from "./components/NewHero";
import SEOSchema from "./components/SEOSchema";
import GoogleMarquee from "./components/TextMarquee";
import WhyChoose from "./components/WhyChoose";
import WorkSpace from "./components/Work-Space";
import WorkspaceSegments from "./components/WorkspaceSegments";
import WorkspaceServices from "./components/WorkspaceService";
import OtherPartners from "@/components/reusables/OtherPartners";
import ServicesSection from "./components/ServiceSection";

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
    title: "Google Partner in Nepal | Workspace & Cloud Solutions | Nest Nepal",
    description:
      "Get Google Workspace and Google Cloud solutions in Nepal with expert migration, licensing, and local support from your trusted Google Partner.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "google-partner-in-nepal/",
  },
};

const page = () => {
  return (

    <div style={{
      background:"linear-gradient(90deg, rgba(33, 123, 254, 0.16) 5.18%, rgba(7, 142, 251, 0.16) 31.68%, rgba(172, 135, 235, 0.16) 54.88%, rgba(238, 77, 93, 0.16) 96.92%)"
    }}>
      <TopHeader  bgColor="#0054D0"/>
      <Header />
      <SEOSchema />
      <NewHero />
      <GoogleMarquee />
      <WhyChoose />
      <ServicesSection/>
      {/* <WorkspaceServices />
      <WorkspaceSegments />
      <Benefits />
      <WorkSpace />
      <GoogleCloudPlans /> */}
      <Why />
      {/* <FAQS /> */}
      <OtherPartners />

      
   </div>  );
};

export default page;