import CurrentVacancy from "./components/CurrentVacancy";
import FAQS from "./components/FAQS";
import Hero from "./components/Hero";
import WhyNest from "./components/WhyNest";


export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Join Our Team: Explore Careers at Nest Nepal",
  keywords:
    "Job opportunities, Careers, Employment, Hiring, Vacancies, Job openings, Professional development, Work environment, Company culture, Employee benefits, Skills development, Career growth, Work-life balance, Job application process, Job descriptions, Qualifications, Job requirements, Diversity and inclusion, Teamwork, Employee testimonials",
  description:
    "Explore exciting job opportunities and advance your career at Nest Nepal. Join our talented team and enjoy a fulfilling work environment, competitive benefits, and opportunities for growth. Discover the diverse range of roles available and apply today to be part of a dynamic organization that values teamwork, innovation, and personal development.",

  openGraph: {
    title: "Join Our Team: Explore Careers at Nest Nepal",
    description:
      "Explore exciting job opportunities and advance your career at Nest Nepal. Join our talented team and enjoy a fulfilling work environment, competitive benefits, and opportunities for growth. Discover the diverse range of roles available and apply today to be part of a dynamic organization that values teamwork, innovation, and personal development.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
  },
};

export default async function page() {
  return (
    <>
      <Hero />
      <WhyNest /> 
      <CurrentVacancy />
      <FAQS />
    </>
  );
}
