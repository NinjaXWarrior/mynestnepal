import HostingPlans from "./components/HostingPlans";
import WeLoveHelping from "@/components/reusables/WeLoveHelping";
import Comparison from "./components/Comparison";
import BenefitsOfWordpress from "./components/BenefitsOfWordpress";
import PeoplesChoice from "@/components/layout/PeoplesChoice";
import CreateAWebsite from "./components/CreateAWebsite";
import FAQS from "./components/FAQ";
import NewHero from "./components/NewHero";
import DomainSearch from "@/components/home/DomainSearch";
import RightLeft from "@/components/reusables/universal/RightLeft";
import LeftRight from "@/components/reusables/universal/LeftRight";
import Benefits from "./components/Benefits";
import WhyNest from "./components/WhyNest";
import AfterHero from "@/components/reusables/AfterHero";
import SEOScript from "./components/SEOScript";
import SEOSchema from "./components/SEOSchema";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Managed & Fast WordPress Hosting in Nepal - Nest Nepal",
  keywords:
    "wordpress hosting in nepal, wordpress host, cheapest hosting wordpress, wordpress web hosting, wordpress hosting nepal, cheap wordpress hosting, cloud hosting nepal",
  description:
    "Nest Nepal offers cheap & optimized wordpress cloud hosting in Nepal that is faster than ever included with free domain name, SSL & 99% guaranteed uptime.",

  openGraph: {
    title: "Managed & Fast WordPress Hosting in Nepal - Nest Nepal",
    description:
      "Nest Nepal offers cheap & optimized wordpress cloud hosting in Nepal that is faster than ever included with free domain name, SSL & 99% guaranteed uptime.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
  },
};

export default async function page() {
  return (
    <>
      <SEOScript />
      <SEOSchema />
      <NewHero />
      <AfterHero />
      <HostingPlans />
      <BenefitsOfWordpress />
      <WeLoveHelping />
      <Comparison />
      <div id="whynest">
        <RightLeft
          subtitle="wooCommerce"
          title="Your Online Store powered by WooCommerce."
          des="From payment and shipping to product screens and category names, you have complete freedom to customize virtually every aspect of your store. With Our Best Affordable WordPress Hosting in Nepal, You get a Blazing fast speed & improved number of customers."
          link="#plans"
          buttonName="Get Started"
          image="/images/wordpress/1.jpg"
          alt="From payment and shipping to product screens and category names, you have complete freedom to customize virtually every aspect of your store."
          iconsrc="/images/wordpress/rli1.png"
        />
      </div>
      <LeftRight
        subtitle="Secure With Us"
        title="Your Website in our Hands, Safe and Secure."
        des="Our Website Backup automatically backs up your data – every day. You can restore your data with a single click. Plus, we do run a Daily Malware scan to ensure Your WordPress website is protected."
        link="#plans"
        buttonName="Get Started"
        image="/images/wordpress/2.jpg"
        alt="Our Website Backup automatically backs up your data – every day. You can restore your data with a single click."
        iconsrc="/images/wordpress/rli2.png"
      />
      <Benefits />
      <RightLeft
        subtitle="One-Click WordPress Installation"
        title="Get Online with a Simple Mouse Click"
        des="It's a convenient one-click installation process, allowing users to quickly set up a WordPress website without the need for manual configuration."
        link="#plans"
        buttonName="Get Started"
        image="/images/wordpress/3.jpg"
        alt="Facilitate swift and hassle-free WordPress website setup through a user-friendly one-click installation process. Say goodbye to manual configurations as you effortlessly launch your website with this convenient solution."
        iconsrc="/images/wordpress/rli3.png"
      />
      <LeftRight
        subtitle="Enhanced Security"
        title="Never Bother With Intruder again!"
        des="We prioritize security measures tailored to WordPress websites. This may include malware scanning, firewalls, DDoS protection, and security audits to safeguard your site against potential threats."
        link="#plans"
        buttonName="Get Started"
        image="/images/wordpress/4.jpg"
        alt="We prioritize security measures tailored to WordPress websites. This may include malware scanning, firewalls, DDoS protection, and security audits to safeguard your site against potential threats."
        iconsrc="/images/wordpress/rli1.png"
      />
      {/* <WhyNest /> */}
      <DomainSearch />
      {/* <CreateAWebsite /> */}
      <PeoplesChoice />
      <FAQS />
    </>
  );
}
