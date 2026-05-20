import AboutStats from "@/app/(general)/about/components/AboutStats";
import PeoplesChoice from "@/components/home/PeoplesChoice";
import TrustedBy from "@/components/home/TrustedBy";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import ConsultBanner from "@/components/reusables/ConsultBanner";
import PerformanceSectionReusable from "@/components/reusables/PerformanceSectionReusable";
import Why from "@/components/reusables/Why";
import Image from "next/image";
import FAQS from "./components/FAQS";
import HostingPlans from "./components/HostingPlans";
import NepalBasedFeatures from "./components/NepalBasedFeatures";
import NepalVpsFeatureGrid from "./components/NepalVpsFeatureGrid";
import NextHero from "./components/NextHero";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import FeaturesCarousel from "@/components/reusables/FeaturesCarousel";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Fast & Reliable VPS Hosting in Nepal | Local Data Centers",
  keywords:
    "vps hosting in nepal, nest nepal vps hosting, nest nepal local vps, best vps provider in nepal, local vps hosting nepal, vps in nepal, linux vps, nvme vps, cheap vps, vps ssd, data center, local server ip, local web server linux, local web server, npm local server, linux cloud vps​, cloud data center, virtual private server, vps nepal based server price, cheap vps hosting nepal, free vps server linux, cheap linux vps hosting, cheap vps server hosting, reliable vps hosting, cheap vps with cpanel, cloud vps hosting nepal, vps with root access nepal, ssd vps server, best virtual private server, virtual private server hosting free, windows virtual private server hosting, data center in nepal, government integrated data center nepal, nepali hosting company, server uptime guarantee, 24/7 hosting support nepal, vps hosting for developers in nepal, buy vps server in nepal with dedicated ip, fast and secure nepal based virtual servers",
  description:
    "Upgrade to VPS in Nepal with cPanels, full root access, 99.9% uptime, and NVMe SSD. Enjoy fast setup, local IPs, and dedicated support from Nest Nepal today.",
  alternates: {
    canonical: "nepal-based-vps-hosting/",
  },

  openGraph: {
    title: "Fast & Reliable VPS Hosting in Nepal | Local Data Centers",
    description:
      "Upgrade to VPS in Nepal with cPanels, full root access, 99.9% uptime, and NVMe SSD. Enjoy fast setup, local IPs, and dedicated support from Nest Nepal today.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "nepal-based-vps-hosting/",
  },
};

const stats = [
  {
    num: "95%",
    description: "Nepal-Hosted Infrastructure",
  },
  {
    num: "10,000",
    description: "ISP-Optimized Connectivity",
  },
  {
    num: "10k+",
    description: "Optimized Bandwidth for Local Use",
  },
];

const features = [
  "Full root access gives you complete control over your server's configuration.",
  "High speed SSD storage delivers fast read/write speeds for enhanced server performance.",
  "Full support for IPv4 and IPv6 ensures future-proof, reliable connectivity.",
  "24/7 Customer Support to assist with any technical issues.",
];

const featureList2 = [
  "High-performance data centers in Nepal to ensure low latency and reliable connectivity.",
  "Enjoy a 99.99% uptime guarantee, ensuring minimal downtime and uninterrupted service.",
  "Protect your VPS from attacks with robust DDoS protection, ensuring secure service.",
  "Fast, reliable connections to improve user experience for both local and global traffic.",
];

const bannerList = [
  {
    title: "Full Root Access ",
  },
  {
    title: "Secure Servers ",
  },
  {
    title: "Scalable VPS Plans ",
  },
  {
    title: "24/7 Support ",
  },
];

const nepalVpsList = [
  {
    title: "Optimized for Nepal Networks",
    description:
      "Ultra-low latency for local users with low-latency VPS servers for maximum speed.",
    image: "/images/optimized/window-vps/vps1.png",
    alt: "Fast Nepal VPS server infrastructure",
  },
  {
    title: "Local Data Security",
    description:
      "Secure VPS with automated Nepal-based backups part of our secure Nepal VPS hosting plans.",
    image: "/images/optimized/window-vps/vps2.png",
    alt: "Security and protection",
  },
  {
    title: "Flexible Resource Management",
    description:
      "Easily scale and storage per your needs with scalable Nepal VPS hosting for growing businesses.",
    image: "/images/optimized/window-vps/vps3.png",
    alt: "Control panel dashboard",
  },
  {
    title: "Expert Nepal Support:",
    description:
      "24/7 assistance for local networks and infrastructure trusted managed Nepal VPS hosting for Nepal websites and applications.",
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
      <div className="space-y-8 ">
        <div>
          <HostingPlans />
          <AboutStats />
        </div>
        <PeoplesChoice bgColor="white" />
        <NepalBasedFeatures />
        <div className=" space-y-8 pb-10  container section-gap">
          <PerformanceSectionReusable
            btnShow
            btnType="link"
            btn_link="#plans"
            btn_text="Check Plans"
            btnText="Check Plans"
            linkShow={false}
            list={features}
            title="Complete Control for Seamless Experience"
            content={
              "Full root access for complete customization. Our VPS offers SSD storage, 24/7 support, and IPv4/IPv6 for peak performance and seamless connectivity."
            }
          >
            <Image
              className="w-[538px] h-auto object-contain"
              height={500}
              width={538}
              src="/images/optimized/nepal-vps/perform1.png"
              alt="secure"
            />
          </PerformanceSectionReusable>
          <PerformanceSectionReusable
            reverse={"flex-col lg:flex-row-reverse"}
            btnShow
            btnType="link"
            btn_link="#plans"
            btn_text="Check Plans"
            btnText="Check Plans"
            linkShow={false}
            list={featureList2}
            title="Performance and Reliability You Can Trust"
            content={
              "Hosted in Nepal-based data centers, our Windows VPS ensures fast, low-latency performance for both local and global traffic. With a 99.99% uptime guarantee and robust DDoS protection, your services will remain secure and always available."
            }
          >
            <Image
              className="w-[538px] h-auto object-contain"
              height={500}
              width={538}
              src="/images/optimized/nepal-vps/perform2.png"
              alt="secure"
            />
          </PerformanceSectionReusable>
        </div>
        <ConsultBanner
          btnColor={"bg-white"}
          imageSrc={"/images/optimized/python/blue.png"}
          png={"/images/optimized/nepal-vps/nnn.png"}
          contentColor={"white"}
          list={bannerList}
          title={"The Nest Standard"}
          content={
            "The Nest Standard is our commitment to every customer: premium web hosting, fast websites, strong security, effortless scalability, and human support you can count on. When you choose Nest Nepal, you get peace of mind."
          }
        />
        <NepalVpsFeatureGrid />        
        <Why />
      </div>
      <FAQS />
      <Footer />
    </>
  );
}
