import PeoplesChoice from "@/components/home/PeoplesChoice";
import TrustedBy from "@/components/home/TrustedBy";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import Why from "@/components/reusables/Why";
import FAQS from "./components/FAQS";
import Functionality from "./components/Functionality";
import Plans from "./components/Plans";
import SecureSectionReusable from "./components/securesection";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import TopHeader from "@/components/TopHeader";
import NewHero from "./components/NewHero";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Zoho Mail in Nepal | Authorized Reseller - Nest Nepal",
  description:
    "Buy Zoho Mail in Nepal at रु 149 per month from Nest Nepal. Get your Zoho Mail from Zoho Authorized Reseller in Nepal at an affordable price with 24/7 support.",
  keywords:
    "zoho mail, zoho email, local zoho support in nepal, zoho partner kathmandu, zoho mail pricing nepal, zoho mail plans nepal, nest nepal zoho mail, mail services nest nepal, zoho email subscription, zoho setup email, zoho mail domain, zoho mail sign up, zoho business mail, zoho mail alternatives, zoho mail download, zoho email pricing, zoho mail server, zoho mail service, zoho mail login inbox, zoho mail login support, download zoho mail for windows, zoho email configuration, zoho email subscription, zoho mail authorized reseller nepal, professional email services nepal, secure email hosting nepal, custom domain email nepal, email migration services nepal, nest nepal zoho services, zoho services in nepal, email for business in nepal,",
  alternates: {
    canonical: "zoho-mail/",
  },

  openGraph: {
    title: "Buy Zoho Mail in Nepal | Authorized Reseller - Nest Nepal",
    description:
      "Buy Zoho Mail in Nepal at रु 149 per month from Nest Nepal. Get your Zoho Mail from Zoho Authorized Reseller in Nepal at an affordable price with 24/7 support.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "zoho-mail/",
  },
};

export default async function page() {
  const features1 = [
    {
      title: "Global edge network with response times less than 100ms.",
    },
    {
      title: "Full-page caching at the edge for instant delivery.",
    },
    {
      title: "Cloudflare Enterprise CDN & WAF included.",
    },
  ];
  const features = [
    "Easily manage your emails and tasks with its intuitive, user-friendly interface.",

    "Synchronize inboxes and collaborate on shared email folders in real-time.",

    "Stay on top of important communication with integrated task management tools.",

    "Securely store your emails in the cloud and access them from anywhere.",
  ];

  return (
    <>
        <TopHeader />
        <Header />
        <SEOScript />
        <SEOSchema />
        <NewHero />
        <TrustedBy />
        {/* <TrustedBy /> */}
        <div className="space-y-8 ">
          <Plans />
          <PeoplesChoice bgColor="white" />
          <Functionality />
          <div className=" container my-8  space-y-10">
            <SecureSectionReusable
              reverse={"flex-col lg:flex-row"}
              linkShow={false}
              list={features1}
              link={"#"}
              image={"/images/optimized/zohomail/zohomailright.webp"}
              title={"Boost Productivity with Zoho Mail Hosting"}
              content={
                "Zoho Mail offers powerful tools and integrated features designed to simplify communication and foster seamless collaboration among team members. It ensures your business operations stay organized, efficient, and running smoothly, helping your team stay productive."
              }
            />
            <SecureSectionReusable
              reverse={"flex-col lg:flex-row-reverse"}
              linkShow={false}
              list={features1}
              link={"#"}
              image={"/images/optimized/zohomail/zohomailleft.webp"}
              title={"Seamless Email Management with Zoho Mail Hosting"}
              content={
                "Zoho Mail Hosting offers a secure, reliable email solution that simplifies the way in which businesses, regardless of size, communicate. Structured to keep you organized with its user-friendly interface, Zoho Mail Hosting facilitates teamwork and guarantees secure communication."
              }
            />
          </div>
          {/* <ZiaSection /> */}
          {/* <Consultation /> */}
          {/* <CustomizedSolution />
      <Workspace /> */}
          <Why />
        </div>

        <FAQS />
        <Footer />
    </>
  );
}
