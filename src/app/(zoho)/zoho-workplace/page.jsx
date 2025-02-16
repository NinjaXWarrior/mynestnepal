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

import Workspaces from "./components/Workspace";
import Testimonials from "@/components/home/Testimonials";
import TrustedBy from "@/components/home/TrustedBy";
import RecentBlogs from "@/components/home/RecentBlogs";
export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Zoho Workplace | Zoho Authorized Reseller - Nest Nepal",
  description:
    "Buy Zoho Workplace in Nepal at Rs. 449 per month from Nest Nepal. Get your Zoho Workplace from an Authorized Reseller in Nepal at an affordable price with 24/7 support.",
  keywords:
    "Zoho workplace, zoho workplace in nepal, zoho workplace nepal, zoho workspace, zoho mail, zoho email in nepal, zoho drive, zoho workdrve, zoho connect, zoho cliq, Zoho docs, Zoho meetings, Zoho workdrive in nepal, zoho hosting, zoho hosting in nepal, zoho hosting nepal",
  alternates: {
    canonical: "zoho/",
  },

  openGraph: {
    title: "Buy Zoho Workplace | Zoho Authorized Reseller - Nest Nepal",
    description:
      "Buy Zoho Workplace in Nepal at Rs. 449 per month from Nest Nepal. Get your Zoho Workplace from an Authorized Reseller in Nepal at an affordable price with 24/7 support.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "zoho/",
  },
};

export default async function page() {
  return (
    <>
      <Header />
      <SEOScript />
      <SEOSchema />
      {/* <Hero /> */}
      <NewHero />
      <TrustedBy />
      {/* <Star /> */}
      <Plans />
      <Testimonials />
      <CustomizedSolution />

      {/* <Guarantee /> */}
      <Workspaces />
      <RecentBlogs />
      {/* <WebHostingBenefit title={"Benefits of Cloud Hosting"} /> */}
      <Why />
      {/* <AfterHero />
      <Plans />
      <BenefitsOfZoho />
      <WeLoveHelping />
      <Comparison /> */}
      {/* <div id="whynest">
        <BenefitsHeader />
        <RightLeft
          subtitle="#1"
          title="Seamless Collaboration with Zoho Meetings"
          des="Experience the power of streamlined communication and collaboration with Zoho Meetings. With its comprehensive suite of business communication tools, Zoho Meetings allows you to effortlessly connect with colleagues, enabling smooth and productive conversations that drive your business forward."
          link="#plans"
          buttonName="Get Started"
          image="/images/zoho/lr1.png"
          alt="zoho reseller in Nepal"
          iconsrc="/images/zoho/rli1.png"
        />
      </div> */}

      {/* <LeftRight
        subtitle="#2"
        title="Unleash The Power of Zoho Connect"
        des="Zoho Connect is a comprehensive collaboration platform that fosters seamless communication and engagement within teams. Featuring a unified workspace, it combines CustomizedSolution, file sharing, and task management. With customizable channels and real-time updates, Zoho Connect empowers teams to collaborate efficiently, enhancing productivity and fostering a collaborative work culture."
        link="#plans"
        buttonName="Get Started"
        image="/images/zoho/lr2.png"
        alt="zoho connect in Nepal"
        iconsrc="/images/zoho/rli2.png"
      />
      <RightLeft
        subtitle="#3"
        title="Empower Your Team with Secure Cloud Storage and Collaboration"
        des="Zoho Drive is a powerful cloud storage and file management platform that revolutionizes the way teams store, access, and collaborate on their important files and documents. With its robust features and intuitive interface, Zoho Drive empowers organizations to streamline their file management processes, enhance collaboration, and ensure secure data storage."
        link="#plans"
        buttonName="Get Started"
        image="/images/zoho/lr3.png"
        alt="Your Online Store powered by Cloud."
        iconsrc="/images/zoho/rli3.png"
      /> */}
      {/* <DomainSearch />
      <OtherSimilar /> */}
      {/* <CreateAWebsite /> */}
      {/* <PeoplesChoice />
      <StartJourney /> */}
      <FAQS />
      <Footer />
    </>
  );
}
