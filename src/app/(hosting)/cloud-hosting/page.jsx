import Benefits from "./components/Benefits";
import Comparison from "./components/Comparison";
import FAQS from "./components/FAQS";
import Hero from "./components/Hero";
import HostingPlans from "./components/HostingPlans";
import SEOScript from "./components/SEOScript";
import SEOSchema from "./components/SEOSchema";

import PeoplesChoice from "@/components/layout/PeoplesChoice";
import WeLoveHelping from "@/components/reusables/WeLoveHelping.jsx";
import BenefitsOfWeb from "../web-hosting/components/BenefitsOfWeb";
import DomainSearch from "@/components/home/DomainSearch";
import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";
import AfterHero from "@/components/reusables/AfterHero";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Cloud Hosting in Nepal | Managed Cloud Host - Nest Nepal",
  keywords:
    "cloud hosting in nepal, cloud host, cheapest hosting cloud, cloud web hosting, cloud hosting nepal, cheap cloud hosting, cloud hosting nepal",
  description:
    "Get the best and fastest cloud hosting in Nepal at an affordable price from Nest Nepal. Enjoy a free domain name, SSL certification, and 99% guaranteed uptime with every purchase.",
  alternates: {
    canonical: "cloud-hosting/",
  },

  openGraph: {
    title: "Cloud Hosting in Nepal | Managed Cloud Host - Nest Nepal",
    description:
      "Get the best and fastest cloud hosting in Nepal at an affordable price from Nest Nepal. Enjoy a free domain name, SSL certification, and 99% guaranteed uptime with every purchase.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "cloud-hosting/",
  },
};

export default async function page() {
  return (
    <>
      <SEOScript />
      <SEOSchema />
      <Hero />
      <AfterHero />
      <HostingPlans />
      <BenefitsOfWeb />
      <WeLoveHelping />
      <Comparison />
      <div id="whynest">
        <RightLeft
          subtitle="eCommerce Business"
          title="Your Online Store powered by Cloud."
          des="Looking for a reliable hosting solution to power your online store? Look no further than cloud hosting! With its flexible, scalable, and high-performance infrastructure, cloud hosting is the perfect choice for any online retailer."
          link="#plans"
          buttonName="Get Started"
          image="/images/cloud-hosting/1.jpg"
          alt="Your Online Store powered by Cloud."
          iconsrc="/images/cloud-hosting/rli1.png"
        />
      </div>
      <LeftRight
        subtitle="Transfer to us"
        title="Free Migration"
        des="We offer a free migration service to help our customers transfer their data from their existing hosting provider to our cloud platform with ease. Our migration process is designed to minimize any downtime or disruptions to your website or application."
        link="#plans"
        buttonName="Get Started"
        image="/images/cloud-hosting/2.jpg"
        alt="We offer a free migration service to help our customers transfer their data from their existing hosting provider to our cloud platform with ease."
        iconsrc="/images/cloud-hosting/rli2.png"
      />
      <Benefits />
      <RightLeft
        subtitle="Robust Disaster Recovery"
        title="Cloud Security: Ensuring Data Protection and Business Continuity"
        des="Benefit your online presence from the vital importance of cloud security in creating strong disaster recovery plans. It ensures comprehensive protection for data and the seamless continuity of business operations. The main objective is to guarantee that cloud-based systems can efficiently handle and bounce back from unexpected disruptions, strengthening overall business resilience."
        link="#plans"
        buttonName="Get Started"
        image="/images/cloud-hosting/3.jpg"
        alt="Your Online Store powered by Cloud."
        iconsrc="/images/cloud-hosting/rli3.png"
      />
      <LeftRight
        subtitle="Super power Cloud"
        title="Leverage the power of cloud hosting"
        des="By leveraging the power of cloud hosting, you can ensure that your website or application is always running smoothly, even during times of high traffic or unexpected spikes in demand. Plus, you'll have access to a range of tools and resources to help you manage your hosting, from automated backups and server scaling to comprehensive security features and round-the-clock support from our expert team."
        link="#plans"
        buttonName="Get Started"
        image="/images/cloud-hosting/4.jpg"
        alt="By leveraging the power of cloud hosting, you can ensure that your website or application is always running smoothly, even during times of high traffic or unexpected spikes in demand."
        iconsrc="/images/cloud-hosting/rli1.png"
      />
      <DomainSearch />
      <PeoplesChoice />
      <FAQS />
    </>
  );
}
