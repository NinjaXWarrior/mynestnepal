import FAQS from "@/components/home/FAQS";
import Hero from "@/components/home/Hero";
import SEOSchema from "@/components/home/SEOSchema";
import SEOScript from "@/components/home/SEOScript";
import RightLeft from "@/components/reusables/universal/RightLeft";
import LeftRight from "@/components/reusables/universal/LeftRight";
import { Suspense } from "react";
import Header from "@/components/layout/header/Header";
import dynamic from "next/dynamic";
import Testimonials from "@/components/home/Testimonials";
import DataCenter from "@/components/home/DataCenter";
import RecentBlogs from "@/components/home/RecentBlogs";
import WhyWork from "@/components/home/WhyWork";
import FirstSuggestion from "@/components/home/FirstSuggestion";
import Guarantee from "@/components/reusables/Guarantee";
import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import Why from "@/components/reusables/Why";
import CompanyStats from "@/components/home/CompanyStats";
import NewHero from "@/components/home/NewHero";
import TrustedBy from "@/components/home/TrustedBy";
import NewTailoredSolutions from "@/components/home/NewTailoredSolutions";
import NewOurPlans from "@/components/home/NewOurPlans";
import NewWhyWork from "@/components/home/NewWhyWork";
import NewWhy from "@/components/reusables/NewWhy";
const OurPlans = dynamic(() => import("@/components/home/OurPlans"), {
  ssr: false,
});

const Plans = dynamic(() => import("@/components/home/Plans"), {
  ssr: false,
});

const Footer = dynamic(() => import("@/components/layout/footer"), {
  ssr: false,
});

const TailoredSolutions = dynamic(
  () => import("@/components/home/TailoredSolutions"),
  {
    ssr: false,
  }
);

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
    <Suspense>
      <Header />
      <SEOScript />
      <SEOSchema />
      {/* <Hero /> */}
      <NewHero />
      <TrustedBy />
      <Plans />
      <Testimonials />
      <CustomizedSolution />
      {/* <TailoredSolutions /> */}
      <NewTailoredSolutions />
      <FirstSuggestion />
      <Guarantee />
      <LeftRight
        title="Ensuring Your Digital Platform is Always Online & Accessible."
        image="/images/optimized/home/newleftright.png"
        alt="get easily migrated to nest nepal"
        des="Discover the power of our cloud hosting services, designed to provide your website with unbeatable uptime and seamless access, ensuring it remains available and responsive around the clock."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Empower Your Digital Presence"
        points={[
          {
            point:
              "<b>NVMe Solid State Drives (SSDs)</b> Benefit from up to 7x faster throughput² with NVMe SSDs, ideal for handling resource-intensive websites effortlessly.",
          },
          {
            point:
              "<b>PHP OPCache</b> Optimize performance with PHP scripts executed once and cached in memory, enabling up to 33% faster server response times.",
          },
          {
            point:
              "<b>Enhanced I/O Capabilities</b> Achieve quicker database queries and minimize website load delays with 10MB/s of I/O resources.",
          },
        ]}
      />
      <RightLeft
        title="Advanced Security Measures to Protect Your Cloud-Hosted Data."
        des="Protect your digital assets with next-gen cloud security built for reliability, trust, and peace of mind. From encryption to disaster recovery, we’ve got every angle covered."
        image="/images/optimized/home/rightleft.png"
        alt="wordpress based sites are very fast with nest nepal hosting"
        link="/wordpress-hosting-in-nepal"
        buttonName="Get Started"
        subtitle="Reliable Cloud Solutions"
        points={[
          {
            point:
              "Your data is protected at every step; encrypted during transfer and storage.",
          },
          {
            point:
              "Enterprise-grade firewalls actively prevent unauthorized access to your environment.",
          },
          {
            point:
              "Restrict access with precision. Only the right people can reach sensitive data or settings.",
          },
          {
            point:
              " Daily backups & fast recovery. Easy restore points included.",
          },
          {
            point:
              "We align with top standards like ISO 27001, GDPR, and SOC 2.",
          },
        ]}
      />
      <DataCenter />
      {/* <OurPlans /> */}
      <NewOurPlans />
      {/* <WhyWork /> */}
      <NewWhyWork />
      {/* <Why /> */}
      <NewWhy />
      <RecentBlogs />
      <FAQS />
      <CompanyStats />
      <Footer />
    </Suspense>
  );
}
