import FAQS from "./components/FAQS";
import Hero from "./components/Hero";
import Plans from "./components/Plans";
import SEOScript from "./components/SEOScript";
import SEOSchema from "./components/SEOSchema";
import OtherSimilar from "./components/OtherSimilar";
import BenefitsOfOffice from "./components/BenefitsOfOffice";

import AfterHero from "@/components/reusables/AfterHero";
import DomainSearch from "@/components/home/DomainSearch";
import PeoplesChoice from "@/components/layout/PeoplesChoice";
import WeLoveHelping from "@/components/reusables/WeLoveHelping";
import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";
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
import Plan from "./components/Plan";
import Testimonials from "@/components/home/Testimonials";
import RecentBlogs from "@/components/home/RecentBlogs";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Microsoft Office 365 in Nepal | Trusted Microsoft Reseller",
  keywords:
    "office 365, microsoft 365, outlook 365, microsoft 365 office, office outlook 365, microsoft 365 pricing, mail 365, mail 365 outlook, microsoft outlook 365, microsoft office, email 365, windows 365, microsoft 365 email, microsoft 365 pricing, microsoft 365 business, buy microsoft office, microsoft products, microsoft 365 price in nepal, office 365 price in nepal, microsoft 365 reseller in nepal, Microsoft Office 365 in nepal, microsoft reseller in nepal",
  description:
    "Buy Microsoft Office 365 from a trustworthy Microsoft reseller in Nepal. Enjoy genuine software and top-notch support for your productivity requirements.",
  alternates: {
    canonical: "microsoft-office-365/",
  },

  openGraph: {
    title: "Buy Microsoft Office 365 in Nepal | Trusted Microsoft Reseller",
    description:
      "Buy Microsoft Office 365 from a trustworthy Microsoft reseller in Nepal. Enjoy genuine software and top-notch support for your productivity requirements.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "microsoft-office-365/",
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
      <Star />
      <Plans />
      <Testimonials />
      <Plan />
      <CustomizedSolution />
      <Workspaces />
      <RecentBlogs />
      {/* <WebHostingBenefit title={"Benefits of Cloud Hosting"} /> */}
      <Why />
      {/* <AfterHero />
      <Plans />
      <BenefitsOfOffice />
      <WeLoveHelping />
      <Comparison /> */}
      {/* <div id="whynest">
        <RightLeft
          subtitle="Apps & Extensions"
          title="Comprehensive Suite of Applications"
          des="Microsoft Office 365 provides a comprehensive suite of productivity applications, including Word, Excel, PowerPoint, Outlook, OneNote, and more. This allows you to have all the essential tools for creating, editing, and collaborating on various types of documents."
          link="#plans"
          buttonName="Get Started"
          image="/images/microsoft/i1.jpg"
          alt="Your Online Store powered by Cloud."
          iconsrc="/images/microsoft/rli1.png"
        />
      </div>
      <LeftRight
        subtitle="Cloud Based"
        title="Cloud-Based Accessibility"
        des="Office 365 is cloud-based, meaning you can access your files and applications from anywhere, using any device with an internet connection. This flexibility enables you to work on your documents on the go, collaborate with teammates remotely, and access your files from multiple devices seamlessly."
        link="#plans"
        buttonName="Get Started"
        image="/images/microsoft/i2.jpg"
        alt="Buy microsoft office 365 from nest nepal and enjoy the advantage of cloud based features"
        iconsrc="/images/microsoft/rli2.png"
      /> */}
      {/* <OtherSimilar />
      <DomainSearch />
      <PeoplesChoice /> */}
      <FAQS />
      <Footer />
    </>
  );
}
