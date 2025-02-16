import Hero from "./components/Hero";
import FAQS from "./components/FAQS";
import Plans from "./components/Plans";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import OtherSimilar from "./components/OtherSimilar";
import BenefitsOfZoho from "./components/BenefitsOfZoho";
import CreateAWebsite from "./components/CreateAWebsite";

import AfterHero from "@/components/reusables/AfterHero";
import DomainSearch from "@/components/home/DomainSearch";
import PeoplesChoice from "@/components/layout/PeoplesChoice";
import WeLoveHelping from "@/components/reusables/WeLoveHelping";
import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";
import BenefitsHeader from "./components/BenefitsHeader";
import StartJourney from "@/components/StartJourney";
import Comparison from "./components/Comparison";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";
import NewHero from "./components/NewHero";
import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import Guarantee from "@/components/reusables/Guarantee";
import Star from "@/components/reusables/Star";
import Why from "@/components/reusables/Why";
import Blogs from "@/components/reusables/Blogs";
import Workspace from "./components/Workspace";
import Plan from "./components/Plan";
import TrustedBy from "@/components/home/TrustedBy";
export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Zoho Mail in Nepal | Authorized Reseller - Nest Nepal",
  description:
    "Buy Zoho Mail in Nepal at Rs. 149 per month from Nest Nepal. Get your Zoho Mail from Zoho Authorized Reseller in Nepal at an affordable price with 24/7 support.",
  keywords:
    "Zoho mail, zoho email, zoho mail nepal, zoho mail in nepal, zoho email nepal, zoho email in nepal, secure zoho email, email and collaboration, secure zoho mail and collaboration, zoho mail premium in nepal, zoho mail lite, zoho mail premium",
  alternates: {
    canonical: "zoho-mail/",
  },

  openGraph: {
    title: "Buy Zoho Mail in Nepal | Authorized Reseller - Nest Nepal",
    description:
      "Buy Zoho Mail in Nepal at Rs. 149 per month from Nest Nepal. Get your Zoho Mail from Zoho Authorized Reseller in Nepal at an affordable price with 24/7 support.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "zoho-mail/",
  },
};

export default async function page() {
  return (
    <>
      <Header />
      <SEOScript />
      <SEOSchema />
      <NewHero />
      {/* <Star /> */}
      <TrustedBy />
      <Plans />
      {/* <Plan /> */}
      <CustomizedSolution />
      <Workspace />
      <Blogs />
      {/* <WebHostingBenefit title={"Benefits of Cloud Hosting"} /> */}
      <Why />
      {/* <Hero />
      <AfterHero />
      <Plans /> */}
      {/* <BenefitsOfZoho /> */}
      {/* <WeLoveHelping />
      <Comparison />
      <div id="whynest">
        <BenefitsHeader />
        <RightLeft
          subtitle="#1"
          title="Seamless Workflows with Zoho Mail Hosting."
          des="Experience unparalleled teamwork enhancement through our integrated collaboration tools. Elevate productivity levels while maintaining impeccable organization across your projects and communications with our comprehensive suite of features."
          link="#plans"
          buttonName="Get Started"
          image="/images/zoho_mail/lr1.png"
          alt="zoho reseller in Nepal"
          // iconsrc="/images/zoho/rli1.png"
        />
      </div> */}

      {/* <LeftRight
        subtitle="#2"
        title="Empowering Your Business with Comprehensive Solutions."
        des="Transform your business with our holistic solutions, meticulously crafted to address every aspect of your hosting needs. From email and web hosting to domain registration, we provide comprehensive services tailored to your success."
        link="#plans"
        buttonName="Get Started"
        image="/images/zoho_mail/lr2.png"
        alt="zoho connect in Nepal"
        // iconsrc="/images/zoho/rli2.png"
      /> */}
      {/* <RightLeft
        subtitle="#3"
        title="Empower Your Team with Secure Cloud Storage and Collaboration"
        des="Zoho Drive is a powerful cloud storage and file management platform that revolutionizes the way teams store, access, and collaborate on their important files and documents. With its robust features and intuitive interface, Zoho Drive empowers organizations to streamline their file management processes, enhance collaboration, and ensure secure data storage."
        link="#plans"
        buttonName="Get Started"
        image="/images/zoho/lr3.png"
        alt="Your Online Store powered by Cloud."
        iconsrc="/images/zoho/rli3.png"
      /> */}
      {/* <DomainSearch /> */}
      {/* <OtherSimilar /> */}
      {/* <CreateAWebsite /> */}
      {/* <PeoplesChoice />
      <StartJourney /> */}
      <FAQS />
      <Footer />
    </>
  );
}
