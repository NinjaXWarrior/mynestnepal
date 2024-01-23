import Plans from "./components/Plans";
import Comparision from "./components/Comparision";
import WeLoveHelping from "@/components/reusables/WeLoveHelping";
import CreateAWebsite from "./components/CreateAWebsite";
import FAQS from "./components/FAQS";
import NewHero from "./components/NewHero";
import PeoplesChoice from "@/components/layout/PeoplesChoice";
import DomainSearch from "@/components/home/DomainSearch";
import RightLeft from "@/components/reusables/universal/RightLeft";
import LeftRight from "@/components/reusables/universal/LeftRight";
import Secured from "./components/Secured";
import AllPlans from "./components/AllPlans";
import AfterHero from "@/components/reusables/AfterHero";
import OtherSimilar from "./components/OtherSimilar";
import SEOScript from "./components/SEOScript";
import BenefitsOfGsuite from "./components/BenefitsOfGsuite";
import SEOSchema from "./components/SEOSchema";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Google WorkSpace (G-Suite) in Nepal - Best Reseller",
  keywords:
    "google workspace in nepal, gsuite in nepal, buy google workspace in nepal, buy gsuite in nepal, google workspace reseller in nepal, gsuite reseller in nepal, cheap google workspace in nepal, cheap gsuite in nepal, authorized gsuite reseller in nepal, authorized google workspace reseller in nepal",
  description:
    "Buy G-Suite in Nepal at Rs. 499 per month from Nest Nepal. Get your Google WorkSpace from Nepal's Best Reseller at an affordable price with 24/7 Support.",

  openGraph: {
    title: "Buy Google WorkSpace (G-Suite) in Nepal - Best Reseller",
    description:
      "Buy G-Suite in Nepal at Rs. 499 per month from Nest Nepal. Get your Google WorkSpace from Nepal's Best Reseller at an affordable price with 24/7 Support.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
  },
};

export default async function page() {
  return (
    <>
      <SEOScript />
      <SEOSchema />
      <NewHero />
      <AfterHero />
      <Plans />
      <BenefitsOfGsuite />
      {/* <AllPlans /> */}
      <WeLoveHelping />
      <Comparision />
      {/* <Secured /> */}
      <RightLeft
        subtitle="Collaborate"
        title="Secured by Google"
        des="Google Workspace comes with multi-factor authentication and world-class encryption offering a highly secure, reliable and compliant environment. Google also has advanced algorithms that detect and alert you about suspicious incidents and ensure top-notch security for your data."
        link="#plans"
        buttonName="Get Started"
        image="/images/gsuite/4.png"
        alt="collaboration"
      />
      <LeftRight
        subtitle="Collaborate"
        title="Make smart schedules for meetings"
        des="Host HD video conferences with Google Meet for up to 250 participants within or outside your team. Get great features like built-in screen-sharing, automatic focus on whoever is speaking, intelligent muting to prevent background noise."
        link="#plans"
        buttonName="Get Started"
        image="/images/gsuite/2.png"
        alt="collaboration"
      />
      <OtherSimilar />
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
      <CreateAWebsite />
      <RightLeft
        subtitle="The Flexibility You Deserve"
        title="Efficient control from a single place"
        des="Effortlessly control user management, group configurations, permissions, and facilitate a smooth migration of current accounts to Google Workspace through the user-friendly Admin Console."
        link="#plans"
        buttonName="Get Started"
        image="/images/gsuite/3.jpg"
        alt="easy management"
      />
      <PeoplesChoice />
      <FAQS />
    </>
  );
}
