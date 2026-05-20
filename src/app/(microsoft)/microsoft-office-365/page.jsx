import FAQS from "./components/FAQS";
import SEOScript from "./components/SEOScript";
import SEOSchema from "./components/SEOSchema";

import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";
import NewHero from "./components/NewHero";
import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import Why from "@/components/reusables/Why";

import Workspaces from "./components/Workspace";
import TrustedBy from "@/components/home/TrustedBy";
import Plans from "./components/Plans";
import OfficePlan from "./components/OfficePlan";
import WhyLtsc from "@/components/home/WhyLtsc";
import MicrosoftStats from "../../../components/home/MicrosoftStats";
import SecureSectionReusable from "@/components/reusables/SecureSectionReusable";
import PeopleReview from "@/components/home/PeopleReview";
import WhyGo from "./components/WhyGo";
import LearnMoreSection from "./components/LearnMoreSection";
import Microsoft365CTASection from "../microsoft-office-ltsc/components/Microsoft365CTASection";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Microsoft 365 in Nepal – Official Microsoft Partner",
  keywords:
    "microsoft partner in nepal, microsoft 365, ms 365, microsoft office 365, office 365 download, microsoft 365 business, install office 365, buy microsoft 365 in nepal, microsoft 365 nest nepal pricing, nest nepal office 365 subscription, nest nepal microsoft partner, microsoft partner kathmandu, office 365 online, microsoft office 365 business, office 365 nepal, activate office 365 free, office 365 business email, office outlook 365​, activate office 365​, buy office 365 business, download office 365 with product key​, microsoft office 365 partner​, microsoft 365 for enterprises in nepal, microsoft 365 cloud services for companies, microsoft 365 for remote teams, microsoft 365 licensing in nepal, buy microsoft 365 in nepal, microsoft 365 best price nepal, microsoft 365 yearly subscription nepal, microsoft 365 monthly subscription nepal, microsoft 365 nepal payment methods, microsoft 365 nepal reseller login, sign up for microsoft 365 nepal, cheapest microsoft 365 subscription nepal",
  description:
    "Looking for Microsoft 365 in Nepal? Buy authentic licenses with Nest Nepal, your Microsoft Partner for Office apps, Copilot, Power BI, and secure business tools.",
  alternates: {
    canonical: "microsoft-office-365/",
  },

  openGraph: {
    title: "Buy Microsoft 365 in Nepal – Official Microsoft Partner",
    description:
      "Looking for Microsoft 365 in Nepal? Buy authentic licenses with Nest Nepal, your Microsoft Partner for Office apps, Copilot, Power BI, and secure business tools.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "microsoft-office-365/",
  },
};

const tabsData = [
  {
    label: "Featured solutions",
    accordion: [
      {
        title: "Cloud Productivity Suite",
        content:
          "Access Word, Excel, PowerPoint, Outlook, and more from anywhere with cloud-powered Microsoft 365 apps for seamless productivity across devices.",
        image: "/images/365/blue_office.png",
      },
      {
        title: "Collaboration & Communication",
        content:
          "Enhance teamwork with Teams, SharePoint, and OneDrive integration for real-time collaboration, file sharing, and communication.",
        image: "/images/365/blue_office.png",
      },
      {
        title: "Advanced Security & Compliance",
        content:
          " Protect sensitive business data with Office 365 enterprise security tools, compliance features, and identity management across your environment.",
        image: "/images/ltsc/cora.png",
      },
      {
        title: "AI & Automation Tools",
        content:
          "Leverage Microsoft 365 AI features like Editor, Designer, and Power Automate to streamline workflows and improve productivity.",
        image: "/images/ltsc/cora.png",
      },
    ],
  },
  {
    label: "Office 365 Applications",
    accordion: [
      {
        title: "Microsoft Word",
        content:
          "Create, edit, and share documents with Microsoft Word, advanced formatting, collaboration, and AI-assisted editing tools.",
        image: "/images/ltsc/cora.png",
      },
      {
        title: "Microsoft Excel",
        content:
          "Analyze data, build complex spreadsheets, and visualize insights with Microsoft Excel formulas and AI enhancements.",
        image: "/images/ltsc/cora.png",
      },
      {
        title: "Microsoft PowerPoint",
        content:
          "Design professional presentations with PowerPoint templates, design suggestions, and real-time collaboration features.",
        image: "/images/ltsc/cora.png",
      },
      {
        title: "Microsoft Outlook",
        content:
          "Manage emails, calendars, and contacts efficiently with Microsoft Outlook, integrating AI tools to save time and prioritize tasks.",
        image: "/images/ltsc/cora.png",
      },
    ],
  },
  {
    label: "Collaboration & Productivity",
    accordion: [
      {
        title: "Microsoft Teams",
        content:
          "Chat, host meetings, and collaborate on files in real time with Teams integration, enhancing productivity across your Office 365 environment.",
        image: "/images/365/blue_office.png",
      },
      {
        title: "OneDrive & SharePoint",
        content:
          "Store, access, and share files securely across devices and teams with OneDrive and SharePoint for seamless teamwork.",
        image: "/images/365/blue_office.png",
      },
      {
        title: "Power Automate",
        content:
          "Automate repetitive tasks and workflows with Power Automate to boost efficiency and reduce manual effort.",
        image: "/images/365/blue_office.png",
      },
      {
        title: "Planner & To Do",
        content:
          "Organize tasks, track project progress, and manage priorities with Planner and To Do smart planning tools.",
        image: "/images/ltsc/cora.png",
      },
    ],
  },
  {
    label: "Office 365 Implementation Services",
    accordion: [
      {
        title: "Deployment & Setup",
        content:
          "Implement Microsoft 365 deployment across your organization with proper configurations for secure and scalable usage.",
        image: "/images/ltsc/cora.png",
      },
      {
        title: "Workflow Integration",
        content:
          "Integrate Office 365 apps into business workflows to improve efficiency, productivity, and collaboration.",
        image: "/images/ltsc/cora.png",
      },
      {
        title: "Security & Compliance",
        content:
          " Ensure your Office 365 environment meets organizational security policies, data governance, and compliance standards.",
        image: "/images/ltsc/cora.png",
      },
      {
        title: "Training & Adoption Support",
        content:
          "Provide hands-on Microsoft 365 training and adoption guidance to help employees maximize productivity using Office 365 tools.",
        image: "/images/ltsc/cora.png",
      },
    ],
  },
];

const features1 = [
  {
    title:
      "Access essential tools for writing, data analysis, and presentations.",
  },
  {
    title:
      "Work together in real-time with your team on shared documents and projects.",
  },
  {
    title:
      "Seamlessly integrate with Teams, SharePoint, and other apps for smoother workflows.",
  },
  {
    title:
      "Stay productive by accessing your files on any device with cloud storage and syncing.",
  },
];

const features = [
  {
    title: "Select from a variety of plans to suit your team's size and needs.",
  },
  {
    title: "Easily add or remove users as your business evolves.",
  },
  {
    title: "Enjoy cost-effective solutions for teams of all sizes.",
  },
  {
    title: "Access advanced enterprise tools as your business grows.",
  },
];

export default async function page() {
  return (
    <>
      <Header />
      <SEOScript />
      <SEOSchema />
      <NewHero />
      <TrustedBy />
      <WhyLtsc
        title="Discover how Microsoft 365 can transform your Nepali business"
        tabsData={tabsData}
      />
      <Plans />
      <MicrosoftStats
        desktop_cover="/images/365/365_stats.png"
        mobile_cover="/images/365/mobile.png"
      />
      <div className=" container my-[4rem]  2xl:my-[7rem] space-y-[2rem] ">
        <SecureSectionReusable
          reverse={"flex-col lg:flex-row-reverse"}
          linkShow={false}
          list={features1}
          link={"#"}
          image={"/images/365/secure1.png"}
          title={"Comprehensive Suite of Productivity Applications "}
          content={
            " Microsoft Office 365 offers a suite of powerful applications designed for every professional need, including Word, Excel, PowerPoint, Outlook, and OneNote. These tools make work flow seamlessly, allowing you to create, edit, and collaborate on documents, spreadsheets, presentations, and emails."
          }
        />
        <SecureSectionReusable
          linkShow={false}
          list={features}
          link={"#"}
          image={"/images/365/secure2.png"}
          title={" Scalable Plans to Fit Businesses of All Sizes "}
          content={
            "Office 365 offers plans that allow you to adjust your subscription to best fit your organization's needs. Whether it's a small business or a large enterprise, you can easily modify your plan as your team grows, ensuring you always have the right tools for your business."
          }
        />
      </div>
      <PeopleReview />
      <WhyGo
        title="Explore the Full Range of Microsoft Office 365 Services"
        content="Unlock the power of cloud productivity with Microsoft Office 365, fully supported by Nest Nepal to help your business collaborate efficiently, streamline workflows, and stay connected."
      />
      <LearnMoreSection />
      <div className=" mt-[4rem] md:mt-[5rem] lg:mt-[6rem]">
        <Microsoft365CTASection
          tag=" Microsoft office 365"
          title=" Seamless Productivity Starts Here"
          content="Unlock the full potential of Microsoft Office 365 in Nepal with expert Office 365 support from Nest Nepal. From setup to adoption, we help your organization work smarter, collaborate better, and stay connected using secure cloud productivity solutions."
        />
      </div>
      {/* <OfficePlan />
      <CustomizedSolution />
      <Workspaces />
      <Why /> */}
      <FAQS />
      <Footer />
    </>
  );
}
