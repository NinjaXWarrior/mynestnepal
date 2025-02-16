import FAQS from "./components/FAQS";
import Hero from "./components/Hero";
import Plans from "./components/Plans";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import OtherSimilar from "./components/OtherSimilar";
import CreateAWebsite from "./components/CreateAWebsite";
import BenefitsOfGsuite from "./components/BenefitsOfGsuite";

import AfterHero from "@/components/reusables/AfterHero";
import DomainSearch from "@/components/home/DomainSearch";
import PeoplesChoice from "@/components/layout/PeoplesChoice";
import WeLoveHelping from "@/components/reusables/WeLoveHelping";
import RightLeft from "@/components/reusables/universal/RightLeft";
import LeftRight from "@/components/reusables/universal/LeftRight";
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
import TrustedBy from "@/components/home/TrustedBy";
import Testimonials from "@/components/home/Testimonials";
import RecentBlogs from "@/components/home/RecentBlogs";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Google WorkSpace (G-Suite) in Nepal - Best Reseller",
  keywords:
    "google workspace in nepal, gsuite in nepal, buy google workspace in nepal, buy gsuite in nepal, google workspace reseller in nepal, gsuite reseller in nepal, cheap google workspace in nepal, cheap gsuite in nepal, authorized gsuite reseller in nepal, authorized google workspace reseller in nepal",
  description:
    "Buy G-Suite in Nepal at Rs. 420 per month from Nest Nepal. Get your Google WorkSpace from Nepal's Best Reseller at an affordable price with 24/7 Support.",
  alternates: {
    canonical: "g-suite/",
  },

  openGraph: {
    title: "Buy Google WorkSpace (G-Suite) in Nepal - Best Reseller",
    description:
      "Buy G-Suite in Nepal at Rs. 420 per month from Nest Nepal. Get your Google WorkSpace from Nepal's Best Reseller at an affordable price with 24/7 Support.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "g-suite/",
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
      <Testimonials />
      <CustomizedSolution />
      <Comparison />
      {/* <Testimonials /> */}

      {/* <Plan /> */}
      {/* <Guarantee /> */}
      <Workspaces />
      <RecentBlogs />
      {/* <WebHostingBenefit title={"Benefits of Cloud Hosting"} /> */}
      <Why />
      {/* <Hero />
      <AfterHero />
      <Plans />
      <BenefitsOfGsuite />
      <WeLoveHelping />
      <Comparison /> */}
      {/* <div id="whynest">
        <RightLeft
          subtitle="Collaborate"
          title="Secured by Google"
          des="Google Workspace comes with multi-factor authentication and world-class encryption offering a highly secure, reliable and compliant environment. Google also has advanced algorithms that detect and alert you about suspicious incidents and ensure top-notch security for your data."
          link="#plans"
          buttonName="Get Started"
          image="/images/gsuite/4.png"
          alt="collaboration"
        />
      </div> */}
      {/* <LeftRight
        subtitle="Collaborate"
        title="Make smart schedules for meetings"
        des="Host HD video conferences with Google Meet for up to 250 participants within or outside your team. Get great features like built-in screen-sharing, automatic focus on whoever is speaking, intelligent muting to prevent background noise."
        link="#plans"
        buttonName="Get Started"
        image="/images/gsuite/2.png"
        alt="collaboration"
      /> */}
      {/* <OtherSimilar />
      <LeftRight
        subtitle="Ease & Comfortability"
        title="Email on your Domain"
        des="Gain the trust of your customers by getting professional email address on your business domain name with Google mail for business. You can also create as many group addresses as per your requirement, like marketing@yourcompany.com, sales@yourcompany.com"
        link="#plans"
        buttonName="Get Started"
        image="/images/gsuite/1.jpg"
        alt="ease and comfort"
      />
      <DomainSearch />
      <CreateAWebsite /> */}
      {/* <RightLeft
        subtitle="The Flexibility You Deserve"
        title="Efficient control from a single place"
        des="Effortlessly control user management, group configurations, permissions, and facilitate a smooth migration of current accounts to Google Workspace through the user-friendly Admin Console."
        link="#plans"
        buttonName="Get Started"
        image="/images/gsuite/3.jpg"
        alt="easy management"
      />
      <PeoplesChoice /> */}
      <FAQS />
      <Footer />
    </>
  );
}
