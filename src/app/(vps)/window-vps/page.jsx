import FAQS from "./components/FAQS";
import HostingPlans from "./components/HostingPlans";
import NextHero from "./components/NextHero";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import WindowVpsFeatures from "./components/WindowVpsFeatures";
import AboutStats from "@/app/(general)/about/components/AboutStats";
import WordPressHostFeatures from "@/app/(hosting)/wordpress-hosting-in-nepal/components/WordPressHostFeatures";
import ConsultBanner from "@/app/(zoho)/zoho-crm/component/ConsultBanner";
import LogoSlider from "@/components/home/LogoSlider";
import PeopleReview from "@/components/home/PeopleReview";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import PerformanceSectionReusable from "@/components/reusables/PerformanceSectionReusable";
import Why from "@/components/reusables/Why";
import Image from "next/image";
import WindowVpsFeatureGrid from "./components/WindowVpsFeatureGrid";
import TrustedBy from "@/components/home/TrustedBy";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Fast and Reliable Windows VPS Hosting in Nepal | Nest Nepal",
  keywords:
    "windows vps, windows vps server, windows vps in nepal, windows vps nepal, windows vps server in nepal, windows vps hosting in  nepal, windows vps hosting nepal, windows vps provider, vps os windows, cheap windows vps, cheap windows vps hosting, cheap windows vps server, windows 10 vps hosting",
  description:
    "Buy Windows VPS hosting in Nepal at रु 1260/month from Nest Nepal. Get the best Windows VPS Server with dedicated CPU, RAM  and storage with 24/7 Support.",
  alternates: {
    canonical: "window-vps/",
  },

  openGraph: {
    title: "Fast and reliable Windows VPS Hosting in Nepal | Nest Nepal",
    description:
      "Buy Windows VPS hosting in Nepal at रु 1260/month from Nest Nepal. Get the best Windows VPS Server with dedicated CPU, RAM  and storage with 24/7 Support.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "window-vps/",
  },
  twitter: {
    title: "Fast and reliable Windows VPS Hosting in Nepal | Nest Nepal",
    description:
      "Buy Windows VPS hosting in Nepal at रु 1260/month from Nest Nepal. Get the best Windows VPS Server with dedicated CPU, RAM  and storage with 24/7 Support.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    card: "summary_large_image",
    url: "window-vps/",
  },
};

const features = [
  "Full root access gives you complete control over your server's configuration.",
  "High speed SSD storage delivers fast read/write speeds for enhanced server performance.",
  "Full support for IPv4 and IPv6 ensures future-proof, reliable connectivity.",
  "24/7 Customer Support to assist with any technical issues.",
];

const features1 = [

  "High-performance data centers in Nepal to ensure low latency and reliable connectivity.",
  ,

  "Enjoy a 99.99% uptime guarantee, ensuring minimal downtime and uninterrupted service.",
  ,

  "Protect your VPS from attacks with robust DDoS protection, ensuring secure service.",
  ,
  "Fast, reliable connections to improve user experience for both local and global traffic.",
];

const bannerList = [
  {
    title: "Full Administrator Access  ",
  },
  {
    title: "Multiple Windows Server Versions ",
  },
  {
    title: "Enhanced Security and Backups ",
  },
  {
    title: "Nepal-Based Low-Latency Server",
  },
];

const webHostingList = [
  {
    title: "Full Administrator Access",
    description: "Complete management of your Windows VPS",
    image: "/images/optimized/window-vps/vps1.png",
    alt: "Fast VPS server infrastructure",
  },
  {
    title: "Pre-Installed Windows OS ",
    description: "Ready-to-use Windows Server versions",
    image: "/images/optimized/window-vps/vps2.png",
    alt: "Security and protection",
  },
  {
    title: ".NET & SQL Server Support ",
    description: "Optimized for Windows apps and databases",
    image: "/images/optimized/window-vps/vps3.png",
    alt: "Control panel dashboard",
  },
  {
    title: "Windows Security Tools ",
    description:
      "Built-in Windows Defender, Firewall, and BitLocker encryption",
    image: "/images/optimized/window-vps/vps4.png",
    alt: "Expert customer support",
  },
];

const cards = [
  {
    badge: " Windows-Optimized Performance",
    title: " High-Speed Nepal Windows VPS",
    description:
      "Run Windows applications and business-critical software with low-latency RDP access, optimized for the Microsoft ecosystem and local Nepal networks.",
    features: [
      "Pre-installed Windows OS Versions ",
      "Active Directory & Group Policy Support ",
      "IIS & Windows Application Optimization",
      "Windows Task Scheduler & Automation ",
    ],
    learnMoreHref: "",
    imageSrc: "/images/web_hosting/feature1.png",
    imageAlt: "Windows VPS hosting dashboard preview",
    padding: " ",
  },
  {
    badge: "Windows VPS Security & Compliance",
    title: "Secure Windows VPS for Nepal",
    description:
      "Protect your Windows workloads with advanced Microsoft-specific security, local compliance, and backup solutions.",
    features: [
      "BitLocker & Windows Encryption",
      "Windows Defender & Firewall Integration ",
      "SQL Server Backup & Restore Options",
      "RDP Session Security & Monitoring ",
    ],
    learnMoreHref: "",
    imageSrc: "/images/web_hosting/feature2.png",
    imageAlt: "Windows VPS security dashboard preview",
    padding: "",
  },
];

const stats = [
  {
    num: "10k+",
    description: "Websites Hosted for scalable businesses",
  },
  {
    num: "15k+ ",
    description: "Customer Satisfied happy & fulfilled",
  },
  {
    num: "99.9% ",
    description: "Uptime Guarantee",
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

const slidersData = [
  {
    coverLeft: "/images/optimized/about/vps-hosting.png",
    title: "What is Windows VPS?",
    content:
      "Windows VPS (Virtual Private Server) provides a dedicated virtual environment with full control and Windows OS support. It's perfect for running custom applications, remote desktop access, and business tools with enhanced performance and security.",
    buttonText: "View VPS Plans",
    cta: "Read More",
  },
  {
    coverLeft: "/images/optimized/about/vps-hosting.png",
    content:
      "Experience smooth and container performance with dedicated CPU, RAM, and SSD storage. Our Windows VPS ensures your applications run efficiently with minimal downtime and maximum reliability.",
    buttonText: "Get Started",
    cta: "Read More",
  },
  {
    coverLeft: "/images/optimized/about/vps-hosting.png",
    content:
      "Stay secure with built-in protection, regular backups, and 24/7 monitoring. Easily manage your server with full admin access and scale resources anytime as your business grows.",
    buttonText: "Explore Plans",
    cta: "Read More",
  },
];

export default async function page() {
  return (
    <div className="overflow-x-hidden">
      <Header />
      <SEOScript />
      <SEOSchema />
      <NextHero />
      <TrustedBy />
      <HostingPlans />
      <div className="space-y-12 ">
        <AboutStats stats={stats} />
        <PeopleReview bgColor={"white"} />
        <WindowVpsFeatures />
        <div className="container  flex flex-col gap-16 md:gap-24 lg:gap-28">
          <PerformanceSectionReusable
            btnShow={true}
            btnType="link"
            btn_link="#plans"
            linkShow={false}
            btn_text={"Check Plans"}
            list={features}
            title={"Complete Control and Support for Seamless experience"}
            content={
              "Gain full root access to customize your VPS as needed. Equipped with fast SSD storage for optimal performance and 24/7 customer support, our VPS plans also support both IPv4 and IPv6 for seamless connectivity and future growth."
            }
          >
            <div className="relative w-fit">
              <Image
                quality={95}
                className="object-cover lg:object-contain w-full h-[348px] md:h-[480px] lg:w-[538px] lg:h-auto  rounded-xl"
                height={438}
                width={538}
                src={"/images/optimized/window-vps/radial.png"}
                alt="Windows VPS "
              />
            </div>
          </PerformanceSectionReusable>
          <PerformanceSectionReusable
            btnShow={true}
            btnType="link"
            btn_link="#plans"
            reverse={" flex-col lg:flex-row-reverse"}
            linkShow={false}
            btn_text={"Check Plans"}
            list={features1}
            title={"Performance and Reliability You Can Trust"}
            content={
              "Hosted in Nepal-based data centers, our Windows VPS ensures fast, low-latency performance for both local and global traffic. With a 99.99% uptime guarantee and robust DDoS protection, your services will remain secure and always available."
            }
          >
            <div className="relative w-fit">
              <Image
                quality={95}
                className="object-cover lg:object-contain w-full h-[348px] md:h-[480px] lg:w-[538px] lg:h-auto  rounded-xl"
                height={438}
                width={538}
                src={"/images/optimized/window-vps/radial2.png"}
                alt="Windows VPS "
              />
            </div>
          </PerformanceSectionReusable>
        </div>

        {/* <WindowVpsComparison
        title="Compare Our Window VPS Hosting Plans in Nepal"
        content="Don’t compromise - choose Nepal’s top window vps hosting plans - fast, secure, reliable and truly unlimited for your website."
      /> */}
        <ConsultBanner
          maxWidth={"xl:max-w-lg"}
          btnColor={"bg-white"}
          imageSrc={"/images/optimized/python/blue.png"}
          png={"/images/optimized/nepal-vps/nnn.png"}
          contentColor={"white"}
          list={bannerList}
          title={"Your Windows Server, Your Rules!"}
          content={
            "Run your Windows applications with full control using Windows VPS hosting in Nepal. Enjoy dedicated SSD storage, scalable resources and enterprise-grade security."
          }
        />
        <WindowVpsFeatureGrid />
        <Why
          content={
            "Find the best Windows VPS hosting plans in Nepal for your business. Compare prices, features, and performance to get the most out of your Windows applications."
          }
        />
      </div>
      <FAQS />
      <Footer />
    </div>
  );
}
