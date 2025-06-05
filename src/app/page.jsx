import CompanyStats from "@/components/home/CompanyStats";
import DataCenter from "@/components/home/DataCenter";
import FAQS from "@/components/home/FAQS";
import FirstSuggestion from "@/components/home/FirstSuggestion";
import NewHero from "@/components/home/NewHero";
import NewOurPlans from "@/components/home/NewOurPlans";
import NewTailoredSolutions from "@/components/home/NewTailoredSolutions";
import RecentBlogs from "@/components/home/RecentBlogs";
import SEOSchema from "@/components/home/SEOSchema";
import SEOScript from "@/components/home/SEOScript";
import Testimonials from "@/components/home/Testimonials";
import TrustedBy from "@/components/home/TrustedBy";
import WhyWork from "@/components/home/WhyWork";
import Header from "@/components/layout/header/Header";
import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import Guarantee from "@/components/reusables/Guarantee";
import Why from "@/components/reusables/Why";
import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";
import dynamic from "next/dynamic";
import { Suspense } from "react";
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

  title: "Nest Nepal | #1 Web Hosting in Nepal – Fast, Secure & Trusted",
  keywords:
    "nest nepal, hosting in nepal, best web hosting in nepal, best hosting in nepal, unlimited hosting in nepal, cheapest web hosting in nepal, web hosting price in nepal, free web hosting in nepal, cloud hosting nepal, managed cloud hosting nepal, affordable web hosting nepal, reseller hosting nepal, vps hosting in nepal, wordpress hosting nepal, professional wordpress hosting nepal, cheap wordpress hosting nepal, best wordpress hosting nepal, managed wordpress hosting nepal, wordpress hosting with cpanel nepal, secure cloud hosting nepal, cloud vps server hosting nepal, shared hosting nepal, domain registration nepal, cheap domain provider nepal, free domain nepal,  domain reseller nepal, domain reselling business Nepal, google workspace nepal, buy google workspace in nepal, google workspace reseller nepal, google cloud services nepal, google cloud partner nepal, gsuite nepal, gsuite pricing nepal, google cloud hosting nepal, google partner nepal, crm in nepal, zoho crm nepal, bigin crm nepal, crm software nepal, crm for business in nepal, crm automation nepal, crm support nepal, zoho partner, zoho reseller nepal, microsoft 365 nepal, buy microsoft 365 in nepal, office 365 business nepal, microsoft partner nepal, office ltsc nepal, microsoft copilot, adobe reseller nepal, buy adobe creative cloud nepal, adobe software nepal, adobe photoshop nepal, adobe license nepal, adobe creative cloud for teams nepal, affiliate marketing in nepal, nest nepal affiliate program, referral program in nepal, nest nepal referral program, nest nepal payout methods, zoom reseller nepal, buy zoom in nepal, zoom subscription nepal, zoom plans nepal, zoom authorized reseller nepal, hr software nepal, hrms software nepal, hr onboarding software Nepal, payroll software nepal, hr software provider kathmandu.",
  description:
    "Nest Nepal is your trusted partner for web hosting, cloud, domains, & business software in Nepal: fast service, real support. Build your digital presence today!",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Nest Nepal | #1 Web Hosting in Nepal – Fast, Secure & Trusted",
    description:
      "Nest Nepal is your trusted partner for web hosting, cloud, domains, & business software in Nepal: fast service, real support. Build your digital presence today!",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "/",
  },
};

export default function Home() {
  return (
    <Suspense>
      {/* <HeaderReverse /> */}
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
        title="Fast, Secure and Reliable Hosting in Nepal for Every Business Need"
        image="/images/optimized/home/newleftright.png"
        alt="get easily migrated to nest nepal"
        des="Whether you need web hosting, cloud hosting, WordPress hosting, VPS hosting, or reseller hosting, we’ve got you covered with fast infrastructure, local support, and unmatched reliability. With our NVMe-powered servers and optimized environments, your website gets the performance it deserves, no matter the size or traffic."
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
          {
            point:
              "<b>99.9% Uptime Guarantee</b> Your website stays online and accessible, backed by our reliable server infrastructure.",
          },
        ]}
      />
      <RightLeft
        title="Advanced Security Measures to Protect Your Cloud Hosted Data."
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
      <WhyWork />
      {/* <NewWhyWork /> */}
      {/* <Why /> */}
      <Why />
      <RecentBlogs />
      <FAQS />
      <CompanyStats />
      <Footer />
    </Suspense>
  );
}
