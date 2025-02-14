import PeoplesChoice from "@/components/layout/PeoplesChoice";
import FAQS from "./components/FAQS";
import Hero from "./components/Hero";
import Pricing from "./components/Pricing";
import SEOSchema from "./components/SEOSchema";
import EasyRegistration from "./components/EasyRegistration";
import RightLeft from "@/components/reusables/universal/RightLeft";
import LeftRight from "@/components/reusables/universal/LeftRight";
import Benefits from "./components/Benefits";
import SEOScript from "./components/SEOScript";
import DomainSearch from "@/components/home/DomainSearch";
import StartJourney from "@/components/StartJourney";
import Footer from "@/components/layout/footer";
import HeaderReverse from "@/components/layout/headerReverse/HeaderReverse";
import NewHero from "./components/NewHero"
import Header from "@/components/layout/header/Header";
import Guarantee from "@/components/reusables/Guarantee";
import Workspace from "./components/Workspace"
import DomainNames from "./components/DomainNames"
import DomainRegistration from "./components/DomainRegistration";
import DomainProtection from "./components/DomainProtection"
import Why from "@/components/reusables/Why";
import Chat from "@/components/reusables/chat";
import CompanyStats from "@/components/home/CompanyStats";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Domain Registration in Nepal | Buy Domains | Nest Nepal",
  keywords:
    "register a domain, domain registration in nepal, domain registration, domain register, cheap domain registrar, domain in nepal",
  description:
    "Domain Registration in Nepal now becomes easy at Nepal's best web hosting and Domain Registration Company. Get your Domain registration service today at Nest Nepal.",
  alternates: {
    canonical: "domains/",
  },

  openGraph: {
    title: "Domain Registration in Nepal | Buy Domains | Nest Nepal",
    description:
      "Domain Registration in Nepal now becomes easy at Nepal's best web hosting and Domain Registration Company. Get your Domain registration service today at Nest Nepal.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "domains/",
  },
};

export default async function page() {
  return (
    <>
      <Header />
      <SEOSchema />
      <SEOScript />
      {/* <Hero /> */}
      <NewHero />
      <DomainNames />
      <DomainRegistration />
      {/* <Guarantee /> */}
      <Chat />
      {/* <DomainProtection/> */}
      <Workspace />
      <Why />
      {/* <Pricing />
      <EasyRegistration />
      <Benefits /> */}
      {/* <RightLeft
        style={{
          marginTop: "4.5rem",
        }}
        subtitle="#1 Business Protection"
        title="Keep your domain locked & in your name."
        image="/images/domains/lrl1.png"
        alt="get easily migrated to nest nepal"
        des="Let's say you forget to renew your domain. Or you change the email
        address on your site account. This is all it takes for someone to step in
        and transfer your domain name away without your permission."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
      />
      <LeftRight
        subtitle="#2 ID Protection"
        title="Your Privacy, Your Right!"
        des="During Domain Registration in Nepal, As your whole personal data is
        available to everyone, it can be accessed by hackers to steal your
        identity. They can use your name and other contact data for fraudulent
        activities and theft."
        image="/images/domains/lrl2.png"
        alt="wordpress based sites are very fast with nest nepal hosting"
        link="/whois"
        buttonName="WHOIS Lookup"
      />
      <RightLeft
        subtitle="#3 Local Identity"
        title="Local Identity Online: Unique Domain Extensions"
        image="/images/domains/lrl3.png"
        alt="get easily migrated to nest nepal"
        des="Your domain name is your digital identity, crucial for standing out online. With domain registration, infuse local flavor into your brand's online presence, connecting authentically with local audiences."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
      />
      <DomainSearch />
      <PeoplesChoice />
      <StartJourney /> */}
      <FAQS />
      <CompanyStats />
      <Footer />
    </>
  );
}
