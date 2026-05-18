import HostingCards from "@/components/home/CardsSection";
import CompanyStats from "@/components/home/CompanyStats";
import DataCenter from "@/components/home/DataCenter";
import FAQS from "@/components/home/FAQS";
import FeatureGrid from "@/components/home/FeatureGrid";
// import FirstSuggestion from "@/components/home/FirstSuggestion";
import NewHero from "@/components/home/NewHero";
import NewOurPlans from "@/components/home/NewOurPlans";
import NewTailoredSolutions from "@/components/home/NewTailoredSolutions";
import PeoplesChoice from "@/components/home/PeoplesChoice";
import Plans from "@/components/home/Plans";
import SEOSchema from "@/components/home/SEOSchema";
import SEOScript from "@/components/home/SEOScript";
import SecureSection from "@/components/home/SecureSection";
// import Testimonials from "@/components/home/Testimonials";
const TrustedBy = dynamic(() => import("@/components/home/TrustedBy"));
// import TrustedBy from "@/components/home/TrustedBy";
import WhyWork from "@/components/home/WhyWork";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import Guarantee from "@/components/reusables/Guarantee";
import Why from "@/components/reusables/Why";
import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";
import dynamic from "next/dynamic";
import { Suspense } from "react";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Nest Nepal: #1 Best Web Hosting in Nepal | Web Hosting Nepal",
  keywords:
    "domain registration nepal, nepal web hosting, domain registration, hosting in nepal, nepal web hosting, web host nepal, web hosting in nepal, Web Hosting Nepal, free domain, nepal domain, best hosting in nepal,  best web hosting in nepal, web hosting services in nepal, reseller hosting, SSL security, reseller hosting, free hosting linux, web hosting company, litespeed hosting, top web hosting company in nepal, cloud nepal, domain reseller, shared hosting, web server nepal, website hosting nepal, eCommerce hosting, cloud Hosting, cloud nepal, domain reseller, shared hosting, vps hosting in nepal, web server nepal,  website hosting nepal, wordpress hosting, wordpress hosting provider, cheapest web hosting in nepal, ecommerce hosting in nepal, reseller hosting in nepal, google cloud cpanel, laravel hosting nepal, linux hosting nepal, affordable web hosting nepal, cheap domain provider, cheap SSD hosting in nepal, cpanel hosting nepal, domain reselling business, google cloud cpanel, laravel hosting nepal, linux hosting nepal, unlimited hosting in nepal, cheap reseller hosting in nepal,",
  description:
    "Nest Nepal is #1 best web hosting in Nepal, featuring unlimited nvme-SSD disk space and bandwidth along with free Domain, SSL, email accounts & 24/7 support.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Nest Nepal: #1 Best Web Hosting in Nepal | Web Hosting Nepal",
    description:
      "Nest Nepal is #1 best web hosting in Nepal, featuring unlimited nvme-SSD disk space and bandwidth along with free Domain, SSL, email accounts & 24/7 support.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "/",
  },
};

export default function Home() {
  return (
    <>
      <Header />
      <SEOScript /> 
      <SEOSchema />
      <NewHero />
      <TrustedBy className="mt-0!" />
      <HostingCards/>
      <Suspense fallback={null}>
        <Plans />
      </Suspense>
      <PeoplesChoice bgColor="#F2F7FF"/>
       <WhyWork />
      <NewTailoredSolutions />
      <SecureSection/>
      <DataCenter />
      <NewOurPlans />
     <FeatureGrid/>
      <Why />
      <FAQS />
      <Footer />
    </>
  );
}
