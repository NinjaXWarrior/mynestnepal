import FAQS from "./components/FAQS";
import NewHero from "./components/Hero";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import Header from "@/components/layout/header/Header";
import TailoredSolutions from "./components/TailoredSolutions";
import PeoplesChoice from "@/components/home/PeoplesChoice";
import Ratings from "@/components/home/Ratings";
import TrustedBy from "@/components/home/TrustedBy";
import Why from "@/components/reusables/Why";
import HowToMigrate from "./components/HowToMigrate";
import HostingPlans from "./components/HostingPlansGrid";
import TopHeader from "@/components/TopHeader";
import Migration from "./components/Migrate";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Free Website Migration | Migrate a Site to Nest Nepal",
  keywords:
    "website migration, free website migration, website migration in nepal, website migration services in nepal, Transfer a wordpress website, move a site to another host, migrate wordpress website, transfer website to another host, Free WordPress Website Migration, Transfer a Site to another host",
  description:
    "Experience hassle-free website migration with Nest Nepal. Enjoy a smooth transfer of your site without any downtime, extra cost, and no data loss. Sign up now!",
  alternates: {
    canonical: "migrate-to-nest-nepal/",
  },

  openGraph: {
    title: "Free Website Migration | Migrate a Site to Nest Nepal",
    description:
      "Experience hassle-free website migration with Nest Nepal. Enjoy a smooth transfer of your site without any downtime, extra cost, and no data loss. Sign up now!",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "migrate-to-nest-nepal/",
  },
};

export default async function page() {
  return (
    <>
    <TopHeader/>
      <Header />
      <SEOSchema />
      {/* <Migration /> */}
      <SEOScript />
      <NewHero />
      <TrustedBy />
      <Ratings />
      <HowToMigrate />
      <TailoredSolutions />
      <HostingPlans/>
      <PeoplesChoice trustedText="white" padding="py-18 mb-12 bg-[radial-gradient(186.47%_128.92%_at_50%_50%,#0953A8_0%,#042142_100%)] " textClassName={"text-white!"} bgImage="radial-gradient(186.47% 128.92% at 50% 50%, #0953A8 0%, #042142 100%)" />
      <Why containerClass="lg:mb-0!" />
      <FAQS />

    </>
  );
}
