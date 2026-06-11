import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import Access from "./components/Access";
import Complete from "./components/Complete";
import Hero from "./components/Hero";
import Plans from "./components/Plans";
import Secured from "./components/Secured";
import Started from "./components/Started";
import Unlock from "./components/Unlock";
import Why from "@/components/reusables/Why";
import WhyVPN from "./components/WhyVPN";
import FAQS from "./components/FAQS";
import Turn from "./components/Turn";
import Workspace from "./components/Workspace"
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import TopHeader from "@/components/TopHeader";
import GradientWrapper from "../nord-vpn-partner-in-nepal/components/GradientWrapper";
import TrustedBy from "@/components/home/TrustedBy";
import NordServicesSlider from "./components/NordServicesSlider";
import ServicesSection from "./components/ServicesSection";
import PeoplesChoice from "@/components/home/PeoplesChoice";
import ThreatStats from "./components/ThreatStats";
import WhyVPNGrid from "./components/WhyVPNGrid";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "NordVPN in Nepal | Secure, Private & Ultra-Fast Connection",
  keywords:
    "nordvpn, nord vpn in nepal, nord vpn free, nepal vpn, vpn, dns, business vpn, vpn website, super vpn, turbo vpn, vpn download, secure vpn, vpn for pc, vpn chrome, express vpn, private vpn, surfshark vpn, vpn pro, gaming vpn, google vpn, opera mini vpn, vpn and proxy, vpn dns, vpn access, vpn market, vpn security, avast vpn, opera vpn windows, nordvpn mac, nordvpn pc, nordvpn cost, nordvpn extension, nordvpn features, nordvpn free key, secure vpn, cheap vpn, buy vpn, buy vpn in nepal, large business vpn, nepal vpn server free, remote access vpn, antivirus with vpn, secure vpn for pc, vpn free online, vpn proxy master, free vpn for india server, best vpn for pc, fastest free vpn, vpn for laptop, vpn for pc, vpn for windows, free vpn for mac, vpn free trial no credit card, best free vpn for linux, free vpn for netflix, use vpn in chrome, vpn client chrome, best vpn for torrenting, brave vpn browser, nord vpn free trial 7 days, nord vpn login, nord vpn premium, create nord vpn account, nordvpn price nepal, nordvpn free premium account, secure vpn for laptop, secure vpn pro, internet security vpn, secure vpn for pc, avast secure vpn, best vpn for gaming, best free vpn for gaming, free vpn for netflix, buy vpn accounts, fast vpn download, fast and free vpn for pc, vpn for companies in nepal, secure vpn for office use, remote work vpn nepal, enterprise vpn solution nepal, vpn for it firms nepal, vpn for netflix nepal, best vpn for youtube, vpn for gaming nepal, buy nordvpn in nepal, vpn with eSewa payment, affordable vpn in nepal, vpn for pc nepal, vpn for router nepal, dns 1.1.1.1, best free vpn app for windows",
  description:
    "Protect your data with NordVPN in Nepal. Official licenses from Nest Nepal, optimized with local payment options for streaming, remote work, and cybersecurity.",
  alternates: {
    canonical: "nord-vpn-in-nepal/",
  },

  openGraph: {
    title: "NordVPN in Nepal | Secure, Private & Ultra-Fast Connection",
    description:
      "Protect your data with NordVPN in Nepal. Official licenses from Nest Nepal, optimized with local payment options for streaming, remote work, and cybersecurity.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "nord-vpn-in-nepal/",
  },
};

const page = () => {
  return (
    <div>
      {/* <TopHeader /> */}
      {/* <Header /> */}

      {/* <Hero /> */}


      <GradientWrapper
        gradientUrl="/revamp/nord-vpn/hero-bg.webp"
        customGradientStyle={{
          minHeight: "100vh",
          backgroundImage: `linear-gradient(180deg, #000A25 24%, rgba(0, 10, 37, 0) 84%)`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "100% 800px"
        }}
        // CHANGE: Lower opacity (e.g., 30%-50%) so the CSS gradient is visible
        gradientClassName={"opacity-100"}
        whiteOverlay={false}
      >
        <TopHeader bgColor='' textColor='#fff' wrapperClassName="border-b border-white/40" />
        <Header
          desktopNavTextClassName="text-[#fff]"
          desktopNavHoverClassName="hover:text-[#fff]/80"
        />
        <div className="min-h-[75vh] items-center justify-center flex">
          <SEOScript />
          <SEOSchema />
          <Hero />
        </div>
      </GradientWrapper>
      <TrustedBy />
      <Plans />
      <NordServicesSlider />
      <ThreatStats />
      {/* <WhyVPN /> */}
      <Access />
      <WhyVPNGrid />
      <ServicesSection />
      {/* <Unlock /> */}
      {/* <Secured /> */}
      {/* <Workspace /> */}
      {/* <Started /> */}
      {/* <Complete /> */}
      {/* <Turn /> */}
      <PeoplesChoice />
      <Why />
      <FAQS />
      <Footer />
    </div>
  );
};

export default page;