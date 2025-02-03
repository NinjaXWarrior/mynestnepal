import Benefits from "./components/Benefits";
import BenefitsOfWordpress from "./components/BenefitsOfWordpress";
import Comparison from "./components/Comparison";
import FAQS from "./components/FAQ";
import Hero from "./components/Hero";
import HostingPlans from "./components/HostingPlans";
import SEOScript from "./components/SEOScript";
import SEOSchema from "./components/SEOSchema";
import NewHero from "./components/NewHero"

import WeLoveHelping from "@/components/reusables/WeLoveHelping";
import PeoplesChoice from "@/components/layout/PeoplesChoice";
import DomainSearch from "@/components/home/DomainSearch";
import RightLeft from "@/components/reusables/universal/RightLeft";
import LeftRight from "@/components/reusables/universal/LeftRight";
import AfterHero from "@/components/reusables/AfterHero";
import BenefitsHeader from "./components/BenefitsHeader";
import StartJourney from "@/components/StartJourney";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";
import SalesChat from "@/components/reusables/chat";
import Guarantee from "../../../components/reusables/Guarantee";
import Neststandard from "../../../components/reusables/Neststandard";
import Plan from "./components/Plan";

import Star from "../../../components/reusables/Star";
import Why from "../../../components/reusables/Why";
import Workspace from "./components/Workspace";
import WebHostingBenefit from "@/components/reusables/Webhostingbenefit";


export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Managed Wordpress Hosting in Nepal - Nest Nepal",
  keywords:
    "wordpress hosting in nepal, wordpress host, cheapest hosting wordpress, wordpress web hosting, wordpress hosting nepal, cheap wordpress hosting, cloud hosting nepal",
  description:
    "Nest Nepal offers cheap & optimized wordpress cloud hosting in Nepal that is faster than ever included with free domain name, SSL & 99% guaranteed uptime.",
  alternates: {
    canonical: "wordpress-hosting-in-nepal/",
  },
  openGraph: {
    title: "Managed Wordpress Hosting in Nepal - Nest Nepal",
    description:
      "Nest Nepal offers cheap & optimized wordpress cloud hosting in Nepal that is faster than ever included with free domain name, SSL & 99% guaranteed uptime.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "wordpress-hosting-in-nepal/",
  },
};

export default async function page() {
  return (
    <>
      <Header />
      <SEOScript />
      <SEOSchema />
      {/* <Hero /> */}
      <NewHero />
      <Star />
      <SalesChat />
      {/* <Scroll /> */}
      <Plan />
      <Neststandard />
      <Workspace />
      <Guarantee />
     <WebHostingBenefit title={"Benefits of WordPress Hosting"} />
      <Why />
      {/* <AfterHero />
      <HostingPlans />
      <BenefitsOfWordpress />
      <WeLoveHelping />
      <Comparison /> */}
      {/* <div id="whynest">
        <BenefitsHeader
          buttonTitle="Navigating The Perks"
          title1="Wordpress Hosting"
          title2="with Nest Nepal."
          description="Experience Enhanced Digital Presence and Superior Performance with Nest Nepal's WordPress Hosting: Offering Unmatched Reliability, Blazing Fast Speeds, and Robust Security to Power Your Online Success."
        />
        <RightLeft
          subtitle="#1"
          title="Your Online Store powered by WooCommerce."
          des="From payment and shipping to product screens and category names, you have complete freedom to customize virtually every aspect of your store. With Our Best Affordable WordPress Hosting in Nepal, You get a Blazing fast speed & improved number of customers."
          link="#plans"
          buttonName="Get Started"
          image="/images/wordpress/1.png"
          alt="From payment and shipping to product screens and category names, you have complete freedom to customize virtually every aspect of your store."
          // iconsrc="/images/wordpress/rli1.png"
        />
      </div> */}
      {/* <LeftRight
        subtitle="#2"
        title="Your Website in our Hands, Safe and Secure."
        des="Our Website Backup automatically backs up your data – every day. You can restore your data with a single click. Plus, we do run a Daily Malware scan to ensure Your WordPress website is protected."
        link="#plans"
        buttonName="Get Started"
        image="/images/wordpress/2.png"
        alt="Our Website Backup automatically backs up your data – every day. You can restore your data with a single click."
        // iconsrc="/images/wordpress/rli2.png"
      />
      <RightLeft
        subtitle="#3"
        title="Get Online with a Simple Mouse Click"
        des="It's a convenient one-click installation process, allowing users to quickly set up a WordPress website without the need for manual configuration."
        link="#plans"
        buttonName="Get Started"
        image="/images/wordpress/3.png"
        alt="Facilitate swift and hassle-free WordPress website setup through a user-friendly one-click installation process. Say goodbye to manual configurations as you effortlessly launch your website with this convenient solution."
        // iconsrc="/images/wordpress/rli3.png"
      /> */}
      {/* <LeftRight
        subtitle="Enhanced Security"
        title="Never Bother With Intruder again!"
        des="We prioritize security measures tailored to WordPress websites. This may include malware scanning, firewalls, DDoS protection, and security audits to safeguard your site against potential threats."
        link="#plans"
        buttonName="Get Started"
        image="/images/wordpress/4.jpg"
        alt="We prioritize security measures tailored to WordPress websites. This may include malware scanning, firewalls, DDoS protection, and security audits to safeguard your site against potential threats."
        iconsrc="/images/wordpress/rli1.png"
      /> */}
      {/* <DomainSearch />
      <Benefits />
      <PeoplesChoice />
      <StartJourney /> */}
      <FAQS />
      <Footer />
    </>
  );
}
