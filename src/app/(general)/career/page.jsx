import AboutStats from "@/components/home/AboutStats";
import PeoplesChoice from "@/components/home/PeoplesChoice";
import TrustedBy from "@/components/home/TrustedBy";
import CoreValues from "./components/CoreValue";
import StayUpdatedBanner from "./components/CTA";
import FAQS from "./components/FAQS";
import Hero from "./components/Hero";
import Opening from "./components/Opening";
import "./components/Scrollbar.css";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import Vacancy from "./components/Vacancy";
import Ratings from "@/components/home/Ratings";
import ApplicationJourney from "./components/Application";
import Why from "@/components/reusables/Why";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Nest Nepal Careers | Jobs, Vacancies & Internships in Nepal",
  keywords:
    "nest nepal careers, nest nepal job openings, nest nepal vacancies, jobs at nest nepal, nest nepal hiring, apply at nest nepal, nest nepal open positions, work at nest nepal, nest nepal internship, job opportunities, web developer jobs in nepal, cloud engineer jobs in nepal, software engineer jobs at nest nepal, graphic designer jobs nest nepal, sales and marketing jobs nepal, business development jobs nest nepal, customer support jobs nest nepal, technical support jobs nepal, devops engineer jobs nest nepal, system admin jobs nepal, internship opportunities at nest nepal, it jobs in kathmandu, careers in nepal tech companies, web hosting company jobs in nepal, jobs in nepali it companies, lalitpur it company jobs, entry level it jobs nepal, freshers jobs in nepal it companies, nest nepal internship program, paid internship nepal, nest nepal job vacancies, current job openings nest nepal, apply online jobs nest nepal, nest nepal recruitment 2025, nest nepal hiring process, it job vacancies in nepal, career opportunities in nepal it, urgent it job vacancies nepal, work culture at nest nepal, careers with growth in nepal it, work life balance jobs nepal, professional development, skills development, job application process, job descriptions, qualifications, diversity and inclusion, teamwork, employee testimonials, best it company to work for in nepal, work culture in it companies nepal, tech company work environment nepal, employee benefits it jobs nepal, nest nepal career opportunities for freshers, best internship opportunities in nepal tech, tech jobs for graduates nepal",
  description:
    "Explore career advancement at Nest Nepal with exciting job prospects. Join our skilled team for a fulfilling work environment, competitive perks, and growth opportunities.",
  alternates: {
    canonical: "career/",
  },

  openGraph: {
    title: "Nest Nepal Careers | Jobs, Vacancies & Internships in Nepal",
    description:
      "Explore career advancement at Nest Nepal with exciting job prospects. Join our skilled team for a fulfilling work environment, competitive perks, and growth opportunities.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "career/",
  },

  twitter: {
    title: "Nest Nepal Careers | Jobs, Vacancies & Internships in Nepal",
    description:
      "Explore career advancement at Nest Nepal with exciting job Prospects. Join our skilled team for a fulfilling work environment, competitive perks, and growth opportunities.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    card: "summary_large_image",
  },
};

const stats = [
  {
    num: "15000+",
    description: "Website hosted",
  },
  {
    num: "10,000",
    description: "Clients served",
  },
  {
    num: "24/7",
    description: "Expert Support",
  },
];

export default async function page() {
  return (
    <div className="  space-y-16  mb-10 ">
      <SEOSchema />
      <SEOScript />
      <div className="">
        <Hero />
        <TrustedBy />
        <Ratings />
        {/* <AboutStats stasts={stats} /> */}
        <CoreValues />
        <Opening />
      </div>
     
      <ApplicationJourney />
      <PeoplesChoice trustedText="white" padding="py-18 mb-12 bg-[radial-gradient(186.47%_128.92%_at_50%_50%,#0953A8_0%,#042142_100%)] " textClassName={"text-white!"} bgImage="radial-gradient(186.47% 128.92% at 50% 50%, #0953A8 0%, #042142 100%)" />

      <Why />
      
      <FAQS />
    </div>
  );
}
