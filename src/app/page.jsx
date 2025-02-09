import CMS from "@/components/home/CMS";
// import DomainSearch from "@/components/home/DomainSearch";
import FAQS from "@/components/home/FAQS";
import HelpingYou from "@/components/home/HelpingYou";
import Hero from "@/components/home/Hero";
// import OtherSimilar from "@/components/home/OtherSimilar";
// import Plans from "@/components/home/Plans";
import SEOSchema from "@/components/home/SEOSchema";
import SEOScript from "@/components/home/SEOScript";
import TrustedBy from "@/components/home/TrustedBy";
import WebHostingInNepal from "@/components/home/WebHostingInNepal";
// import PeoplesChoice from "@/components/layout/PeoplesChoice";
import RightLeft from "@/components/reusables/universal/RightLeft";
import LeftRight from "@/components/reusables/universal/LeftRight";
// import OurPlans from "@/components/home/OurPlans";
import WorldMap from "@/components/home/WorldMap";
import Benefits from "@/components/home/Benefits";
// import StartJourney from "@/components/StartJourney";
import { Suspense } from "react";
// import TailoredSolutions from "@/components/home/TailoredSolutions";
import Header from "@/components/layout/header/Header";
// import Footer from "@/components/layout/footer";
import dynamic from "next/dynamic";
import Testimonials from "@/components/home/Testimonials";
import Features from "@/components/home/Features";
import DataCenter from "@/components/home/DataCenter";
import RecentBlogs from "@/components/home/RecentBlogs";
import WhyNest from "@/components/home/WhyNest";
import WhyWork from "@/components/home/WhyWork";
import FirstSuggestion from "@/components/home/FirstSuggestion";
import Guarantee from "@/components/reusables/Guarantee";
import Chat from "@/components/reusables/chat";
import Why from "@/components/reusables/Why";
import CompanyStats from "@/components/home/CompanyStats";

const OurPlans = dynamic(() => import("@/components/home/OurPlans"), {
  ssr: false,
});

const Plans = dynamic(() => import("@/components/home/Plans"), {
  ssr: false,
});

const Footer = dynamic(() => import("@/components/layout/footer"), {
  ssr: false,
});

const PeoplesChoice = dynamic(
  () => import("@/components/layout/PeoplesChoice"),
  {
    ssr: false,
  }
);

const StartJourney = dynamic(() => import("@/components/StartJourney"), {
  ssr: false,
});

const DomainSearch = dynamic(() => import("@/components/home/DomainSearch"), {
  ssr: false,
});

const OtherSimilar = dynamic(() => import("@/components/home/OtherSimilar"), {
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
      <Hero />
      {/* <TrustedBy /> */}
      {/* <OurPlans /> */}
      <Plans />
      <Testimonials />
      {/* <Features /> */}
      <Chat />
      {/* <CMS /> */}
      {/* <WebHostingInNepal /> */}
      {/* <HelpingYou /> */}
      <TailoredSolutions />
      <FirstSuggestion />
      {/* <MoneyBack /> */}
      <Guarantee />
      {/* <Benefits /> */}
      <LeftRight
        title="Ensuring Your Digital Platform is Always Online & Accessible."
        image="/images/hero/rli1.png"
        alt="get easily migrated to nest nepal"
        des="Discover the power of our cloud hosting services, designed to provide your website with unbeatable uptime and seamless access, ensuring it remains available and responsive around the clock."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        // iconsrc="/images/hero/rli2.png"
        subtitle="Optimized Hosting"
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
        des="Benefit from our advanced security features designed to protect your online assets. With us, rest assured that your data and transactions are safely managed on highly secure cloud platforms, providing robust protection against threats."
        image="/images/hero/rli2.png"
        alt="wordpress based sites are very fast with nest nepal hosting"
        link="/wordpress-hosting-in-nepal"
        buttonName="Get Started"
        // iconsrc="/images/hero/rli1.png"
        subtitle="Optimized Hosting"
        points={
          [
            // {
            //   title: "NVMe Solid State Drives (SSDs)",
            //   description:
            //     "Benefit from up to 7x faster throughput² with NVMe SSDs, ideal for handling resource-intensive websites effortlessly.",
            // },
            // {
            //   title: "PHP OPCache",
            //   description:
            //     "Optimize performance with PHP scripts executed once and cached in memory, enabling up to 33% faster server response times.",
            // },
            // {
            //   title: "Enhanced I/O Capabilities",
            //   description:
            //     "Achieve quicker database queries and minimize website load delays with 10MB/s of I/O resources.",
            // },
          ]
        }
      />
      <DataCenter />
      {/* <DomainSearch /> */}
      {/* <OtherSimilar /> */}
      {/* <WorldMap /> */}
      {/* <PeoplesChoice /> */}
      {/* <StartJourney /> */}
      <OurPlans />
      <WhyWork />
      {/* <WhyNest /> */}
      <Why />
      <RecentBlogs />
      <FAQS />
      <CompanyStats />
      <Footer />
    </Suspense>
  );
}
