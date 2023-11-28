import BuildAndHost from "@/components/home/BuildAndHost";
import CMS from "@/components/home/CMS";
import Clients from "@/components/home/Clients";
import CustomersHappy from "@/components/home/CustomersHappy";
import DomainSearch from "@/components/home/DomainSearch";
// import Domains from "@/components/home/Domains";
import FAQS from "@/components/home/FAQS";
import HelpingYou from "@/components/home/HelpingYou";
import HostingPlans from "@/components/home/HostingPlans";
import NestNepalHosting from "@/components/home/NestNepalHosting";
import Hero from "@/components/home/Hero";
// import OurPartners from "@/components/home/OurPartners";
import Plans from "@/components/home/Plans";
// import SiteSpeed from "@/components/home/SiteSpeed";
// import SupportAndAssitance from "@/components/home/SupportAndAssitance";
// import Switching from "@/components/home/Switching";
import WebHostingInNepal from "@/components/home/WebHostingInNepal";
// import WebsiteTemplates from "@/components/home/WebsiteTemplates";
import WhyNest from "@/components/home/WhyNest";
// import Wordpress from "@/components/home/Wordpress";
import PeoplesChoice from "@/components/layout/PeoplesChoice";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Nest Nepal: #1 Best Web Hosting in Nepal | Web Hosting Nepal",
  keywords:
    "domain registration nepal, nepal web hosting, domain registration, hosting in nepal, nepal web hosting, web host nepal, web hosting in nepal, Web Hosting Nepal, free domain, nepal domain, best hosting in nepal,  best web hosting in nepal, web hosting services in nepal, reseller hosting, SSL security, reseller hosting, free hosting linux, web hosting company, litespeed hosting, top web hosting company in nepal, cloud nepal, domain reseller, shared hosting, web server nepal, website hosting nepal, eCommerce hosting, cloud Hosting, cloud nepal, domain reseller, shared hosting, vps hosting in nepal, web server nepal,  website hosting nepal, wordpress hosting, wordpress hosting provider, cheapest web hosting in nepal, ecommerce hosting in nepal, reseller hosting in nepal, google cloud cpanel, laravel hosting nepal, linux hosting nepal, affordable web hosting nepal, cheap domain provider, cheap SSD hosting in nepal, cpanel hosting nepal, domain reselling business, google cloud cpanel, laravel hosting nepal, linux hosting nepal, unlimited hosting in nepal, cheap reseller hosting in nepal,",
  description:
    "Nest Nepal is #1 best web hosting in Nepal, featuring unlimited nvme-SSD disk space and bandwidth along with free Domain, SSL, email accounts & 24/7 support.",
  openGraph: {
    title: "Nest Nepal: #1 Best Web Hosting in Nepal | Web Hosting Nepal",
    description:
      "Nest Nepal is #1 best web hosting in Nepal, featuring unlimited nvme-SSD disk space and bandwidth along with free Domain, SSL, email accounts & 24/7 support.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <CustomersHappy />
      <HostingPlans />
      <Plans />
      <DomainSearch />
      <PeoplesChoice />
      <CMS />
      <WebHostingInNepal />
      {/* <WebsiteTemplates /> */}
      {/* <SupportAndAssitance /> */}
      {/* <Switching /> */}
      {/* <SiteSpeed /> */}
      {/* <Domains /> */}
      {/* <Wordpress /> */}
      {/* <OurPartners /> */}
      <HelpingYou />
      <WhyNest />
      <NestNepalHosting />
      <BuildAndHost />
      <Clients />
      <FAQS />
    </>
  );
}
