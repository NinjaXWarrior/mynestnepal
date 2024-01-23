import BuildAndHost from "@/components/home/BuildAndHost";
import CMS from "@/components/home/CMS";
import Clients from "@/components/home/Clients";
import DomainSearch from "@/components/home/DomainSearch";
import FAQS from "@/components/home/FAQS";
import HelpingYou from "@/components/home/HelpingYou";
import NestNepalHosting from "@/components/home/NestNepalHosting";
import Hero from "@/components/home/Hero";
import Plans from "@/components/home/Plans";
import WebHostingInNepal from "@/components/home/WebHostingInNepal";
import PeoplesChoice from "@/components/layout/PeoplesChoice";
import RightLeft from "@/components/reusables/universal/RightLeft";
import LeftRight from "@/components/reusables/universal/LeftRight";
import TrustedBy from "@/components/home/TrustedBy";
import SEOScript from "@/components/home/SEOScript";
import OtherSimilar from "@/components/home/OtherSimilar";
import OurPlans from "@/components/home/OurPlans";
import TrustedByNew from "@/components/home/TrustedByNew";
import SEOSchema from "@/components/home/SEOSchema";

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
      <SEOScript />
      <SEOSchema />
      <Hero />
      {/* <TrustedByNew /> */}
      <TrustedBy />
      <OurPlans />
      <Plans />
      <CMS />
      <WebHostingInNepal />
      <HelpingYou />
      <RightLeft
        title="Making Your Online Business Launch Effortless."
        image="/images/Nest/2.jpg"
        alt="get easily migrated to nest nepal"
        des="Get all the premium tools from Nest Nepal and get your business
        online in a matter of no time. We can also help beginners to
        launch their first website without any burden."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        iconsrc="/images/hero/rli2.png"
      />
      <LeftRight
        title="Nest Nepal believes in your right to put your ideas online."
        des="Put your money to work, with our affordable promised web hosting features and pricing. That is the Reason We claim ourselves the Best WebHosting in Nepal."
        image="/images/Nest/16.jpg"
        alt="wordpress based sites are very fast with nest nepal hosting"
        link="/wordpress-hosting-in-nepal"
        buttonName="Get Started"
        iconsrc="/images/hero/rli1.png"
      />
      {/* <RightLeft
        title="Switching from another host? Get free migration!"
        image="/images/Nest/lr3.jpg"
        alt="get easily migrated to nest nepal"
        des="Our dedicated Server Migrations Team is standing by to transfer all your web content without dataloss and downtime."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        iconsrc="/images/hero/rli2.png"
      />
      <LeftRight
        title="Feel the Speed of WordPress, Its how it meant to be."
        des="Our LiteSpeed Servers provides Proper caching to your WordPress site to maintain the Performance & Speed while maintaining resource usage low."
        image="/images/Nest/lr2.jpg"
        alt="wordpress based sites are very fast with nest nepal hosting"
        link="/wordpress-hosting-in-nepal"
        buttonName="Get Started"
        iconsrc="/images/hero/rli1.png"
      /> */}
      <DomainSearch />
      <OtherSimilar />
      {/* <NestNepalHosting />
      <BuildAndHost />
      <RightLeft
        title="Don't Get Mad, Get WordPress"
        image="/images/Nest/lr1.jpg"
        alt="Get all the premium tools from Nest Nepal and get your business online in a matter of no time."
        des="Nothing works better than a light speed fast WordPress with all the premium WordPress tools and top notch security."
        buttonName="Get Started"
        link="/wordpress-hosting-in-nepal"
        iconsrc="/images/hero/rli2.png"
      /> */}
      <Clients />
      <PeoplesChoice />
      <FAQS />
    </>
  );
}
