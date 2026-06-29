import Why from "@/components/reusables/Why";
import FAQS from "./components/FAQS";
import Hero from "./components/Hero";
import TopHeader from "@/components/TopHeader";
import PeoplesChoice from "@/components/home/PeoplesChoice";
import Ratings from "@/components/home/Ratings";
import TrustedBy from "@/components/home/TrustedBy";
import Header from "@/components/layout/header/Header";
import TailoredSolutions from "./components/NewTailoredSolutions";
import GradientWrapper from "./components/GradientWrapper";
import EmailSolutions from "./components/EmailSolutions";
import CRMSolutions from "./components/CRMSolutions";
import Collaboration from "./components/Collaboration";
import HostingandDomain from "./components/HostingandDomain";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),
  title: "",
  keywords: "",
  description: "",
  alternates: {
    canonical: "business/",
  },
  openGraph: {
    title: "",
    description: "",
  },
};

export default async function page() {
  return (
    <>
      {/* Activated the black gradient overlay prop here */}
      <GradientWrapper gradientUrl="/revamp/business/hero-bg.webp" blackGradientOverlay={true}>
        <TopHeader bgColor='' textColor='#fff' wrapperClassName="border-b border-white/40" />
        <Header
          desktopNavTextClassName="text-[#fff]"
          desktopNavHoverClassName="hover:text-[#fff]/80"
        />
        <div className="xl:min-h-[75vh] items-center justify-center flex">
          <Hero />
        </div>
      </GradientWrapper>

      <TrustedBy />
      <Ratings />
      <HostingandDomain />
      <EmailSolutions />
      <CRMSolutions />
      <Collaboration />
      <TailoredSolutions />
      <PeoplesChoice showStats={true} padding="py-18 mb-12 bg-gradient-to-r from-[#89BFFF] via-[#E6F2FF] to-[#89BFFF]" textClassName={"text-[#1B1B1B]!"} bgImage="radial-gradient(186.47% 128.92% at 50% 50%, #0953A8 0%, #042142 100%)" statsColor="text-[#1B1B1B]" trustedText="text-[#1B1B1B]" trustedBg="#4385F324" />
      <Why />
      <FAQS />
    </>
  );
}