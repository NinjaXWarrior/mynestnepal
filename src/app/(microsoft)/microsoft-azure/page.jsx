import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import Blogs from "@/components/reusables/Blogs";
import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import Guarantee from "@/components/reusables/Guarantee";
import Star from "@/components/reusables/Star";
import Why from "@/components/reusables/Why";
import FAQS from "./component/FAQS";
import MainHero from "./component/MainHero";
import Benefits from "./component/Benefits";
import Details from "./component/Details";
import Complete from "./component/Complete";
import TrustedBy from "@/components/home/TrustedBy";
import CodingAssistant from "./component/CodingAssistant";
import TheNestStandard from "@/components/reusables/TheNestStandard";
import HostingCompany from "./component/HostingCompany";
import Workspace from "./component/Workspace";
import Secured from "./component/Secured";
import WhyAzure from "./component/WhyAzure";
import SEOSchema from "./component/SEOSchema";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Microsoft Azure in Nepal | Host, Secure, Scale | Nest Nepal",
  keywords:
    "microsoft azure in nepal, azure cloud services nepal, azure services in kathmandu, azure services in Lalitpur, azure hosting nepal, nepal cloud computing, azure solutions nepal, azure cloud nepal, nepali azure services, azure cloud provider nepal, microsoft azure partner nepal, azure cloud hosting nepal, virtual machines in nepal, azure sql database, azure blob storage, kubernetes service in nepal, azure devops, azure migration services in nepal, backup and disaster recovery nepal, azure networking in nepal, azure security and compliance, azure for startups in nepal, azure for smes nepal, azure for nepali enterprises, azure for e-commerce nepal, azure pricing in nepal, azure free account nepal, azure pay-as-you-go azure subscription in nepal, azure billing in nepal, azure discounts nepal, azure uptime, azure scalability in nepal, azure redundancy nepal, azure high availability in nepal, azure load balancing in nepal, azure latency, azure monitoring in nepal, azure optimization in nepal, azure and aws nepal, azure and gcp nest nepal, azure and office 365 nepal, azure and power bi nepal, azure and microsoft teams, azure customer service, azure nepali technical support, azure partner in nepal, azure reseller nepal, azure consulting, azure implementation nepal, azure managed services in nepal, azure solutions provider nepal, how to use microsoft azure in nepal, benefits of azure for nepali businesses, azure cloud hosting for nepali websites, azure for digital transformation in nepal, azure training and certification in nepal, affordable azure services in nepal, azure cloud solutions for startups in nepal, azure migration services in nepal, secure azure cloud services in nepal",
  description:
    "Get Microsoft Azure in Nepal with high availability, secure payments, 24/7 support, and secure cloud hosting. Scalable, affordable, and trusted by Nest Nepal.",
  alternates: {
    canonical: "microsoft-azure/",
  },

  openGraph: {
    title: "Microsoft Azure in Nepal | Host, Secure, Scale | Nest Nepal",
    description:
      "Get Microsoft Azure in Nepal with high availability, secure payments, 24/7 support, and secure cloud hosting. Scalable, affordable, and trusted by Nest Nepal.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "microsoft-azure/",
  },
};

function page() {
  return (
    <>
      <Header />
      <SEOSchema />
      <MainHero />
      <TrustedBy />
      <Complete />
      <CodingAssistant />
      <Benefits />
      <TheNestStandard />
      <WhyAzure />
      {/* <CustomizedSolution /> */}
      {/* <Guarantee /> */}
      {/* <Details /> */}
      {/* <Blogs />  */}
      {/* <Why /> */}
      <Secured />
      <Workspace />
      <FAQS />
      <HostingCompany />
      <Footer />
    </>
  );
}

export default page;
