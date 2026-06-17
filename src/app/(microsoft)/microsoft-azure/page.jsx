import PeoplesChoice from "@/components/home/PeoplesChoice";
import TrustedBy from "@/components/home/TrustedBy";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import Why from "@/components/reusables/Why";
import TopHeader from "@/components/TopHeader";
import Benefits from "./component/Benefits";
import Complete from "./component/Complete";
import FAQS from "./component/FAQS";
import FeaturesList from "./component/FeaturesList";
import MainHero from "./component/MainHero";
import ProductsAndServices from "./component/ProductsAndServices";
import Secured from "./component/Secured";
import SEOSchema from "./component/SEOSchema";
import GradientWrapper from "../microsoft-office-365/components/GradientWrapper";
import AzureProductsSection from "./component/AzureProducts";
export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Microsoft Azure Cloud Solutions in Nepal | Nest Nepal",
  keywords:
    "microsoft azure, microsoft azure in nepal, microsoft partner in nepal, azure and gcp nest nepal, azure and office 365 nepal, azure services in kathmandu, azure services in lalitpur, azure hosting nepal, nepal cloud computing, azure solutions nepal, azure cloud nepal, nepali azure services, azure cloud provider nepal, microsoft azure partner nepal, azure cloud hosting nepal, azure migration services in nepal, secure azure cloud services in nepal, virtual machines in nepal, azure sql database, azure blob storage, kubernetes service in nepal, azure devops, azure migration services in nepal, backup and disaster recovery nepal, azure networking in nepal, azure security and compliance, azure for startups in nepal, azure for smes nepal, azure for nepali enterprises, azure for e-commerce nepal, azure pricing in nepal, azure pay-as-you-go subscription in nepal, azure billing in nepal, azure discounts nepal, azure uptime, azure scalability in nepal, azure redundancy nepal, azure high availability in nepal, azure load balancing in nepal, azure latency, azure monitoring in nepal, azure optimization in nepal, azure and aws nepal, azure and power bi nepal, azure and microsoft teams, azure customer service, azure nepali technical support, azure partner in nepal, azure reseller nepal, azure consulting, azure implementation nepal, azure managed services in nepal, azure solutions provider nepal, how to use microsoft azure in nepal, benefits of azure for nepali businesses, azure cloud hosting for nepali websites, azure training and certification in nepal, affordable azure services in nepal, azure cloud solutions for startups in nepal",
  description:
    "Get Microsoft Azure in Nepal with secure, scalable, and reliable cloud solutions. Deploy applications, protect business data, and scale faster with Nest Nepal.",
  alternates: {
    canonical: "microsoft-azure/",
  },

  openGraph: {
    title: "Microsoft Azure Cloud Solutions in Nepal | Nest Nepal",
    description:
      "Get Microsoft Azure in Nepal with secure, scalable, and reliable cloud solutions. Deploy applications, protect business data, and scale faster with Nest Nepal.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "microsoft-azure/",
  },
};

function page() {
  return (
    <main className="bg-[#F4FAFF]">
      <GradientWrapper gradientUrl="/revamp/microsoft-azure/azure.png" gradientClassName={"opacity-100"} whiteOverlay={false}>

        <TopHeader />
        <Header />
        <SEOSchema />
        <MainHero />
        <SEOSchema />
      </GradientWrapper>
      <TrustedBy bgColor="#F4FAFD" />
      <Complete />
      <ProductsAndServices />
      <Benefits />
      <FeaturesList />
      <Secured />
      <AzureProductsSection />
      <PeoplesChoice bgImage="/revamp/microsoft-azure/bg-peoples-choice.png" />
      <Why />
      <FAQS />
      <Footer />
    </main>
  );
}

export default page;
