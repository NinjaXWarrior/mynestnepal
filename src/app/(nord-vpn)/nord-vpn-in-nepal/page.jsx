import PeoplesChoice from "@/components/home/PeoplesChoice";
import TrustedBy from "@/components/home/TrustedBy";
import Header from "@/components/layout/header/Header";
import Why from "@/components/reusables/Why";
import TopHeader from "@/components/TopHeader";
import Access from "./components/Access";
import FAQS from "./components/FAQS";
import Hero from "./components/Hero";
import NordServicesSlider from "./components/NordServicesSlider";
import Plans from "./components/Plans";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import ThreatStats from "./components/ThreatStats";
import WhyVPNGrid from "./components/WhyVPNGrid";
import GradientWrapper from "./components/GradientWrapper";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "NordVPN in Nepal | Secure VPN Solutions | Nest Nepal",
  keywords:
    "nordvpn, nord vpn in nepal, nord vpn free, nepal vpn, vpn, dns, business vpn, vpn website, super vpn, turbo vpn, vpn download, secure vpn, vpn for pc, vpn chrome, express vpn, private vpn, surfshark vpn, vpn pro, gaming vpn, google vpn, opera mini vpn, vpn and proxy, vpn dns, vpn access, vpn market, vpn security, avast vpn, opera vpn windows, nordvpn mac, nordvpn pc, nordvpn cost, nordvpn extension, nordvpn features, nordvpn free key, secure vpn, cheap vpn, buy vpn, buy vpn in nepal, large business vpn, nepal vpn server free, remote access vpn, antivirus with vpn, secure vpn for pc, vpn free online, vpn proxy master, free vpn for india server, best vpn for pc, fastest free vpn, vpn for laptop, vpn for pc, vpn for windows, free vpn for mac, vpn free trial no credit card, best free vpn for linux, free vpn for netflix, use vpn in chrome, vpn client chrome, best vpn for torrenting, brave vpn browser, nord vpn free trial 7 days, nord vpn login, nord vpn premium, create nord vpn account, nordvpn price nepal, nordvpn free premium account, secure vpn for laptop, secure vpn pro, internet security vpn, secure vpn for pc, avast secure vpn, best vpn for gaming, best free vpn for gaming, free vpn for netflix, buy vpn accounts, fast vpn download, fast and free vpn for pc, vpn for companies in nepal, secure vpn for office use, remote work vpn nepal, enterprise vpn solution nepal, vpn for it firms nepal, vpn for netflix nepal, best vpn for youtube, vpn for gaming nepal, buy nordvpn in nepal, vpn with eSewa payment, affordable vpn in nepal, vpn for pc nepal, vpn for router nepal, dns 1.1.1.1, best free vpn app for windows",
  description:
    "Protect your privacy online with NordVPN in Nepal. Get genuine NordVPN subscriptions, expert guidance, and local support from Nest Nepal for secure and unrestricted internet access.",
  alternates: {
    canonical: "nord-vpn-in-nepal/",
  },

  openGraph: {
    title: "NordVPN in Nepal | Secure VPN Solutions | Nest Nepal",
    description:
      "Protect your privacy online with NordVPN in Nepal. Get genuine NordVPN subscriptions, expert guidance, and local support from Nest Nepal for secure and unrestricted internet access.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "nord-vpn-in-nepal/",
  },
};

const page = () => {
  return (
    <div>
      <GradientWrapper>
       <div className="relative">
         <TopHeader bgColor='' textColor='#fff' wrapperClassName="border-b border-white/40" />
        <Header
          desktopNavTextClassName="text-[#fff]"
          desktopNavHoverClassName="hover:text-[#fff]/80"
        />
        <SEOScript />
        <SEOSchema />
        <div className="xl:min-h-[80vh] items-center justify-center flex">
          <Hero />
        </div>
       </div>
      </GradientWrapper>
      <TrustedBy />
      <Plans />
      <NordServicesSlider />
      <ThreatStats />
      <Access />
      <WhyVPNGrid />
      <PeoplesChoice />
      <Why />
      <FAQS />

    </div>
  );
};

export default page;