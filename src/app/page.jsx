import HostingCards from "@/components/home/CardsSection";
import CompanyStats from "@/components/home/CompanyStats";
import DataCenter from "@/components/home/DataCenter";
import FAQS from "@/components/home/FAQS";
// import FirstSuggestion from "@/components/home/FirstSuggestion";
import NewHero from "@/components/home/NewHero";
import NewOurPlans from "@/components/home/NewOurPlans";
import NewTailoredSolutions from "@/components/home/NewTailoredSolutions";
import PeoplesChoice from "@/components/home/PeoplesChoice";
import Plans from "@/components/home/Plans";
import SEOSchema from "@/components/home/SEOSchema";
import SEOScript from "@/components/home/SEOScript";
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
      {/* <Testimonials /> */}
      <PeoplesChoice bgColor="#F2F7FF"/>
       <WhyWork />
      <CustomizedSolution />
      <NewTailoredSolutions />
      {/* <FirstSuggestion /> */}
      <Guarantee />
      <LeftRight
        title="Fast, Secure and Reliable Hosting in Nepal for Every Business Need"
        image="/images/optimized/home/newleftright.png"
        alt="get easily migrated to nest nepal"
        des="Look, we get it. You've probably been burned by slow hosting before. From simple websites to complex online stores, we handle it all. Web hosting, cloud solutions, WordPress sites, VPS setups, reseller packages, whatever your business needs, we've got the tech and the local team to back it up. Our NVMe-powered servers don't mess around, and neither do we."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Empower Your Digital Presence"
        points={[
          {
            point:
              "<b>NVMe Solid State Drives (SSDs)</b> Get up to 7x faster speeds with NVMe storage that are perfect for handling those resource-heavy sites that slow others down.",
          },
          {
            point:
              "<b>PHP OPCache</b> Your PHP scripts run once, then get cached in memory. The result? Server response times that are roughly 33% faster.",
          },
          {
            point:
              "<b>Enhanced I/O Capabilities</b> Database queries happen quicker and pages load without those annoying delays, thanks to 10MB/s dedicated I/O resources.",
          },
          {
            point:
              "<b>99.9% Uptime Guarantee</b> Your site stays live when it matters most, backed by infrastructure that doesn't quit on you.",
          },
        ]}
      />
      <RightLeft
        title="Advanced Security Measures to Protect Your Cloud Hosted Data."
        des="Keep your digital assets safe with cutting-edge cloud security which is built for reliability, trust, and real peace of mind. From encryption to disaster recovery, we've got every angle covered."
        image="/images/optimized/home/rightleft.png"
        alt="wordpress based sites are very fast with nest nepal hosting"
        link="/wordpress-hosting-in-nepal"
        buttonName="Get Started"
        subtitle="Reliable Cloud Solutions"
        points={[
          {
            point:
              "<b>We keep your data locked down tight -</b> Everything gets encrypted whether it's moving between servers or just sitting in storage.",
          },
          {
            point:
              "<b>Heavy-duty firewalls -</b> Stand guard around the clock, blocking anyone who shouldn't be poking around your stuff.",
          },
          {
            point:
              "<b>Restrict access with precision -</b> Only the right people can reach sensitive data or settings.",
          },
          {
            point:
              "<b>Daily backups & fast recovery -</b> Easy restore points included.",
          },
          {
            point:
              "<b>We follow the rulebook -</b> ISO 27001, GDPR, SOC 2, all the standards that matter for keeping your business compliant.",
          },
        ]}
      />
      <DataCenter />
      <NewOurPlans />
     
      <Why />
      <FAQS />
      <CompanyStats />
      <Footer />
    </>
  );
}
