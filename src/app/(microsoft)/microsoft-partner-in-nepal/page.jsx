import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Partner from "./components/Partner";
import NewBenefits from "./components/NewBenefits";
import Related from "./components/Related";
import Business from "./components/Business";
import DefenderComparison from "./components/DefenderComparison";
import Insite from "./components/Insite";
import Workspace from "./components/Workspace";
import FAQS from "./components/FAQS";
import Testimonials from "@/components/home/Testimonials";
import SEOSchema from "./components/SEOSchema";
import Why from "@/components/reusables/Why";
import WhyChooseUs from "./components/WhyChooseUs";
import TextMarquee from "./components/TextMarquee";
import TopHeader from "@/components/TopHeader";
import GradientWrapper from "../microsoft-office-365/components/GradientWrapper";
import SecureSection from "./components/SecureSection";
import OtherPartners from "@/components/reusables/OtherPartners";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Microsoft Partner in Nepal | Genuine Microsoft Product Licenses",
  keywords:
    "microsoft partner in nepal, become microsoft partner nepal, microsoft reseller nepal, nest nepal microsoft partner, microsoft partner kathmandu, microsoft 365, ms 365, microsoft office 365, ltsc, microsoft ltsc, microsoft defender in nepal, microsoft copilot nepal, power bi, microsoft 365 business, install office 365, buy microsoft 365 in nepal, microsoft 365 nest nepal pricing, nest nepal office 365 subscription, activate office 365 free, office 365 business email, office outlook 365​, activate office 365​, download office 365 with product key​, microsoft office 365 partner​, microsoft copilot reseller nepal, microsoft copilot features, ai tools for business, copilot in microsoft 365, ms copilot nepal office, best ai tools for business, microsoft 365 copilot download, buy microsoft copilot nepal, microsoft copilot for businesses in nepal, microsoft copilot subscription nepal, microsoft copilot for it companies nepal, microsoft copilot for startups in nepal, office ltsc nepal login, office offline, office ltsc nepal price, ltsc licensing, office ltsc download, office offline activation, office 365 offline setup, microsoft ltsc for business, ltsc for companies, microsoft defender antivirus, defender microsoft​, antivirus software, microsoft antivirus, windows antivirus, antivirus with vpn, nepali antivirus, microsoft defender for endpoint, microsoft defender for business, buy antivirus in nepal, microsoft defender license pricing, nest nepal microsoft defender, power bi download, microsoft power bi, power bi dashboard, ms power bi, power bi pricing, power bi server, power bi alternatives, power bi license cost, power bi microsoft teams, microsoft power bi for mac, open-source data visualization tools like tableau",
  description:
    "Nest Nepal is your official Microsoft Partner in Nepal. Get Office 365, Power BI, & other MS products with secure licensing, local billing & expert support.",
  alternates: {
    canonical: "microsoft-partner-in-nepal/",
  },

  openGraph: {
    title: "Microsoft Partner in Nepal | Genuine Microsoft Product Licenses",
    description:
      "Nest Nepal is your official Microsoft Partner in Nepal. Get Office 365, Power BI, & other MS products with secure licensing, local billing & expert support.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "microsoft-partner-in-nepal/",
  },
};

const page = () => {
  return (
    <main className="bg-[#FFF8F3]">

      <GradientWrapper
        gradientUrl="/images/optimized/microsoft-partner/hero-bg.png"
        customGradientStyle={{
          minHeight: "95vh"
        }}
        gradientClassName={"opacity-100"}
        whiteOverlay={false}
      >
        <TopHeader bgColor='' textColor='#353535' wrapperClassName="border-b border-gray-300/5" />
        <Header
          desktopNavTextClassName="text-[#353535]"
          desktopNavHoverClassName="hover:text-[#353535]/80"
        />
        <Hero />
      </GradientWrapper>

      <SEOSchema />
      <TextMarquee />
      <WhyChooseUs />
      <Services />
      <Partner />
      <Related />
      <NewBenefits />
      <SecureSection />
      {/* <Workspace /> */}
      <Business />
      <Why />
      {/* <DefenderComparison /> */}
      {/* <Insite /> */}
      {/* <Testimonials /> */}
      {/* <FAQS /> */}
            <OtherPartners />
      
      <Footer />
    </main>
  );
};

export default page;
