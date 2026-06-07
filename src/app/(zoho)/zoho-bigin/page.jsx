import PeoplesChoice from "@/components/home/PeoplesChoice";
import TrustedBy from "@/components/home/TrustedBy";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import Why from "@/components/reusables/Why";
import AllInOne from "./components/AllInOne";
import ZohoComparison from "./components/BiginComparison";
import FAQS from "./components/FAQS";
import FeatureCards from "./components/FeatureCards";
import Hero from "./components/Hero";
import HostingPlans from "./components/HostingPlans";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import WhyLtsc from "./components/ZohoFeatures";
import TopHeader from "@/components/TopHeader";
import LightRays from "@/components/reusables/LightRays";
import MeaningfulAiSection from "./components/MeaningfulAiSection";
import GradientWrapper from "@/app/(microsoft)/microsoft-office-365/components/GradientWrapper";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Bigin CRM | Simple & Easy-To-Use CRM by Zoho in Nepal",
  keywords:
    "simple crm, crm pricing, crm for startups, bigin login, bigin zoho, bigin crm, bigin dashboard, nest nepal zoho services, nest nepal zoho support, zoho alternatives free, zoho bigin crm nepal, zoho bigin pricing nepal, zoho bigin services kathmandu, zoho partner kathmandu, zoho distributor kathmandu, zoho partners, zoho alternatives, zoho mail, zoho workspace, affordable crm for startups in nepal, zoho authorized partner nepal, best crm for nepali businesses, simple mobile crm, simple crm system, zoho authorized partners, zoho consulting partner, best sales crm for startups​, official zoho reseller nepal.",
  description:
    "Nest Nepal is an authorized Zoho Bigin CRM partner in Nepal. Get local support, expertise, and scalable CRM solutions for your growing business today.",
  alternates: {
    canonical: "zoho-bigin/",
  },

  openGraph: {
    title: "Bigin CRM | Simple & Easy-To-Use CRM by Zoho in Nepal",
    description:
      "Nest Nepal is an authorized Zoho Bigin CRM partner in Nepal. Get local support, expertise, and scalable CRM solutions for your growing business today.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "zoho-bigin/",
  },
};

function page() {
  return (
    <div>
      <GradientWrapper customGradientStyle={{
        background: "linear-gradient(180deg, #156E4F 0%, #103C46 100%)"
      }}
      gradientUrl=""
      gradientClassName={"opacity-100"}
        whiteOverlay={false}
      >
        {/* <div className="absolute inset-0 z-10 bg-[#146B50]">
          <LightRays
            raysOrigin="top-left"
            raysColor="#ffffff"
            raysSpeed={1}
            lightSpread={0.5}
            rayLength={3}
            followMouse={true}
            mouseInfluence={0.1}
            noiseAmount={0}
            distortion={0.1}
            className=""
            pulsating={false}
            fadeDistance={0.5}
            saturation={1}
          />
        </div> */}
        <div className="relative z-20">
          <TopHeader bgColor='' textColor='#fff' wrapperClassName="border-b border-gray-300/5" />
          <Header
            desktopNavTextClassName="text-white"
            desktopNavHoverClassName="hover:text-white/80"
          />
          <SEOScript />
          <SEOSchema />
          <Hero />
        </div>
      </GradientWrapper>
      <div className="my-12">
        <TrustedBy />
        <HostingPlans />
      </div>
      <WhyLtsc />
      <AllInOne />
      <ZohoComparison />
      <FeatureCards />
      {/* <Functionality />
      <TheNestStandard /> */}
      <MeaningfulAiSection />
      <PeoplesChoice />
      <Why />
      <FAQS />
      <Footer />
    </div>
  );
}

export default page;
