import TopHeader from "@/components/TopHeader";
import NewHero from "@/components/home/NewHero";
import SEOSchema from "@/components/home/SEOSchema";
import SEOScript from "@/components/home/SEOScript";
import Header from "@/components/layout/header/Header";
import dynamic from "next/dynamic";
import { Suspense } from "react";

const TrustedBy = dynamic(() => import("@/components/home/TrustedBy"));
const Ratings = dynamic(() => import("@/components/home/Ratings"));
const HostingCards = dynamic(() => import("@/components/home/HostingCards"));
const Plans = dynamic(() => import("@/components/home/Plans"));
const NewTailoredSolutions = dynamic(() => import("@/components/home/NewTailoredSolutions"));
const EmailSolutions = dynamic(() => import("@/components/home/Solutions"));
const DataCenter = dynamic(() => import("@/components/home/DataCenter"));
const FeaturedApps = dynamic(() => import("@/components/home/FeaturedApps"));
const PeoplesChoice = dynamic(() => import("@/components/home/PeoplesChoice"));
const Why = dynamic(() => import("@/components/reusables/Why"));
const FAQS = dynamic(() => import("@/components/home/FAQS"));

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),
  title: "Web Hosting in Nepal - Starting at Rs. 90/mo | Nest Nepal",
  keywords:
    "domain registration nepal, nepal web hosting, domain registration, hosting in nepal, nepal web hosting, web host nepal, web hosting in nepal, Web Hosting Nepal, free domain, nepal domain, best hosting in nepal,  best web hosting in nepal, web hosting services in nepal, reseller hosting, SSL security, reseller hosting, free hosting linux, web hosting company, litespeed hosting, top web hosting company in nepal, cloud nepal, domain reseller, shared hosting, web server nepal, website hosting nepal, eCommerce hosting, cloud Hosting, cloud nepal, domain reseller, shared hosting, vps hosting in nepal, web server nepal,  website hosting nepal, wordpress hosting, wordpress hosting provider, cheapest web hosting in nepal, ecommerce hosting in nepal, reseller hosting in nepal, google cloud cpanel, laravel hosting nepal, linux hosting nepal, affordable web hosting nepal, cheap domain provider, cheap SSD hosting in nepal, cpanel hosting nepal, domain reselling business, google cloud cpanel, laravel hosting nepal, linux hosting nepal, unlimited hosting in nepal, cheap reseller hosting in nepal,",
  description:
    "Get 70% OFF on fast and secure web hosting in Nepal starting at Rs. 90/mo with NVMe SSD storage, free SSL, 99.9% uptime, and 24/7 local support.",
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
    <div className="bg-[#F8F9FA]  ">
      <TopHeader />
      <Header />
      <SEOScript />
      <SEOSchema />
      <NewHero />
      <TrustedBy />
      <Ratings />
      <HostingCards />
      <Suspense fallback={null}>
        <Plans />
      </Suspense>
      <NewTailoredSolutions />
      <EmailSolutions />
      <DataCenter />
      <FeaturedApps />
      <PeoplesChoice trustedText="white" padding="py-18 mb-12 bg-[radial-gradient(186.47%_128.92%_at_50%_50%,#0953A8_0%,#042142_100%)] " textClassName={"text-white!"} bgImage="radial-gradient(186.47% 128.92% at 50% 50%, #0953A8 0%, #042142 100%)" />
      <Why containerClass="mb-8! "/>
      <FAQS />
    </div>);
}
