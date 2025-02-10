import NewHero from "./components/NewHero";
import SEOScript from "./components/SEOScript";

import FAQS from "@/components/home/FAQS";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
// import Chat from "@/components/reusables/Chat";
import Guarantee from "@/components/reusables/Guarantee";
import Neststandard from "@/components/reusables/Neststandard";
import Star from "@/components/reusables/Star";
import Why from "@/components/reusables/Why";
import Plan from "./components/Plan";
import Workspace from "./components/Workspace";
// import Webhostingbenefit from "./components/Webhostingbenefit";
import Testimonials from "@/components/home/Testimonials";
import WebHostingBenefit from "@/components/reusables/Webhostingbenefit";
import Comparison from "./components/Comparison";
import HostingPlans from "./components/HostingPlans";
import Chat from "@/components/reusables/chat";
import CompanyStats from "@/components/home/CompanyStats";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Unlimited Web Hosting in Nepal | Cloud Hosting & Servers",
  keywords:
    "web hosting in nepal, hosting in nepal, shared hosting in nepal, students hub hosting, developers hub hosting, corporate hub hosting, nest nepal hosting, cloud hosting, web host nepal, web hosting nepal, cheapest hosting in nepal, cheap hosting",
  description:
    "Buy best unlimited web hosting in Nepal with free Domain, SSL, cPanel, unlimited Space and bandwidth. 24x7 support, money back and 99.95% uptime guarantee.",
  alternates: {
    canonical: "web-hosting/",
  },

  openGraph: {
    title: "Buy Unlimited Web Hosting in Nepal | Cloud Hosting & Servers",
    description:
      "Buy best unlimited web hosting in Nepal with free Domain, SSL, cPanel, unlimited Space and bandwidth. 24x7 support, money back and 99.95% uptime guarantee.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "web-hosting/",
  },
};

function page() {
  return (
    <>
      <Header />
      <SEOScript />
      {/* <Hero /> */}
      <NewHero />
      <Star />

      {/* <AfterHero /> */}
      <HostingPlans />
      <Testimonials />
      {/* <BenefitsOfWeb /> */}
      {/* <WeLoveHelping /> */}
      <Chat />
      <Comparison />
      <Plan />
      {/* <Scroll /> */}
      <Neststandard />
      {/* <BenefitsHeader
        buttonTitle="Navigating The Perks"
        title1="Web Hosting"
        title2="with Nest Nepal"
        description="Seamlessly integrate web hosting solutions with Nest Nepal's services to empower
        your online presence, enhance operational productivity & benefit from our expert Support."
      /> */}
      <Workspace />
      {/* <BestNepaliHosting />
      <StandardOnAll /> */}
      {/* <DomainSearch /> */}
      {/* <MoneyBack />
      <Benefits /> */}
      {/* <PeoplesChoice /> */}
      {/* <StartJourney /> */}
      <Guarantee />
      <WebHostingBenefit title={"Benefits of Web Hosting"} />
      {/* <Webhostingbenefit /> */}
      <Why />
      <FAQS />
      <CompanyStats />
      <Footer />
    </>
  );
}

export default page;
