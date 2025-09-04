import FAQS from "./components/FAQS";
import Hero from "./components/Hero";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import CoreValues from "./components/CoreValue";
import Application from "./components/Application";
import Testimonials from "./components/Testimonials";
import Opening from "./components/Opening";
import Vacancy from "./components/Vacancy";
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
};

export default async function page() {
  return (
    <>
      <SEOSchema />
      <SEOScript />
      <Hero />
      <CoreValues />
      <Vacancy/>
      <Opening />
      <Testimonials />
      <Application />
      <FAQS />
    </>
  );
}