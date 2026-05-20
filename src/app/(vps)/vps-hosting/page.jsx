import FAQS from "./components/FAQS";
import HostingPlans from "./components/HostingPlans";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";

import AboutStats from "@/app/(general)/about/components/AboutStats";
import PeoplesChoice from "@/components/home/PeoplesChoice";
import TrustedBy from "@/components/home/TrustedBy";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import ConsultBanner from "@/components/reusables/ConsultBanner";
import FeaturesCarousel from "@/components/reusables/FeaturesCarousel";
import Why from "@/components/reusables/Why";
import Functionality from "./components/Functionality";
import InternationalVpsComparison from "./components/InternationalVpsComparison";
import InternationalVpsFeats from "./components/InternationalVpsFeats";
import NextHero from "./components/NextHero";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Fast & Secure VPS Hosting Nepal | Global Cloud Servers | Nest Nepal",
  keywords:
    "vps hosting in nepal, vps in nepal, vps hosting, vps host nepal, buy vps in nepal, buy server in nepal, cloud server nepal, cloud nepal",
  description:
    "Host globally with Nest Nepal VPS. Access international & Nepal-based servers, Linux & Windows options, root access, uptime guarantee & 24/7 expert support.",
  alternates: {
    canonical: "vps-hosting/",
  },

  openGraph: {
    title:
      "Fast & Secure VPS Hosting Nepal | Global Cloud Servers | Nest Nepal",
    description:
      "Host globally with Nest Nepal VPS. Access international & Nepal-based servers, Linux & Windows options, root access, uptime guarantee & 24/7 expert support.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "vps-hosting/",
  },
};

const stats = [
  {
    num: "10,000+",
    description: " VPS Deployments Worldwide",
  },
  {
    num: "50+ ",
    description: "Strategic Data Center Locations",
  },
  {
    num: "24/7",
    description: "Award-Winning Support Team",
  },
];

const bannerList = [
  {
    title: "Website size & traffic ",
  },
  {
    title: "Performance and security requirements ",
  },
  {
    title: "Storage, email, and database needs",
  },
];

const logoGrid = [
  {
    icon: "/images/window-vps/icon1.png",
    title: "RDP Session Manager",
  },
  {
    icon: "/images/window-vps/icon2.png",
    title: ".NET Application Optimizer ",
  },
  {
    icon: "/images/window-vps/icon3.png",
    title: "SQL Server Maintenance ",
  },
  {
    icon: "/images/window-vps/icon4.png",
    title: "Windows Task Automation",
  },
];

const webHostingList = [
  {
    title: "High-Speed Performance",
    description:
      "Enjoy ultra-fast speeds with dedicated CPU & RAM, NVMe VPS storage, and worldwide server locations for low-latency performance.",
    image: "/images/optimized/window-vps/vps1.png",
    alt: "Fast VPS server infrastructure",
  },
  {
    title: "Advanced VPS Security",
    description:
      "Protect your applications with isolated VPS environments, firewalls, automated backups, and powerful DDoS protection.",
    image: "/images/optimized/window-vps/vps2.png",
    alt: "Security and protection",
  },
  {
    title: "Easy VPS Management",
    description:
      "Manage your VPS effortlessly with a smart dashboard, 1-click deployments, full root access, and instant scaling options.",
    image: "/images/optimized/window-vps/vps3.png",
    alt: "Control panel dashboard",
  },
  {
    title: "24/7 VPS Expert Support",
    description:
      "Get round-the-clock assistance from VPS specialists for setup, optimization, and troubleshooting.",
    image: "/images/optimized/window-vps/vps4.png",
    alt: "Expert customer support",
  },
];

export default async function page() {
  return (
    <>
      <Header />
      <SEOScript />
      <SEOSchema />
      <NextHero />
      <TrustedBy />
      {/* <Star /> */}
      <HostingPlans />
      <AboutStats stats={stats} />
      <div className=" py-5">
        <PeoplesChoice bgColor="white" />
      </div>
      <InternationalVpsFeats />
      {/* <InternationalVpsComparison /> */}
      <div className=" mt-[4rem] lg:mt-[6rem]">
        <ConsultBanner
          maxWidth={"xl:max-w-lg"}
          btnColor={"bg-white"}
          imageSrc={"/images/optimized/python/blue.png"}
          png={"/images/optimized/nepal-vps/nnn.png"}
          contentColor={"white"}
          list={bannerList}
          title={"Not sure which plan to choose?"}
          content={
            "Find the right web hosting plan instantly with smart recommendations tailored to your website’s speed, security, and budget needs, perfect for blogs, business sites, and portfolios."
          }
        />
      </div>

      <div className=" my-[2rem] lg:my-[3rem]">
        <Functionality />
      </div>
      
      <Why />
      <FAQS />
      <Footer />
    </>
  );
}
