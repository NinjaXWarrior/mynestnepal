import TopHeader from "@/components/TopHeader";
import SEOSchema from "../whois/components/SEOSchema";
import Result from "./components/Result";
import Header from "@/components/layout/header/Header";
import DomainFeaturesSection from "./components/WhoIs";


export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "WHOIS Lookup - Nest Nepal",
  keywords:
    "whois lookup tool nepal, nepal domain whois, whois lookup nepal, whois lookup nest nepal",
  description:
    "With our Whois lookup tool, you can find out who is the owner of a domain and whether the one you want is available.",
  alternates: {
    canonical: "whois-result/",
  },

  openGraph: {
    title: "WHOIS Lookup - Nest Nepal",
    description:
      "With our Whois lookup tool, you can find out who is the owner of a domain and whether the one you want is available.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "whois-result/",
  },
};

export default async function page() {
  return (
    <div className="relative">
      <TopHeader/>
      <Header />
      <SEOSchema />
      <Result />
      <DomainFeaturesSection />
    </div>
  );
}
