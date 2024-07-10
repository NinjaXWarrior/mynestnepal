import React from "react";
import Hero from "./components/Hero";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Join Our Team: Explore Careers at Nest Nepal",
  keywords:
    "Job opportunities, Careers, Employment, Hiring, Vacancies, Job openings, Professional development, Work environment, Company culture, Employee benefits, Skills development, Career growth, Work-life balance, Job application process, Job descriptions, Qualifications, Job requirements, Diversity and inclusion, Teamwork, Employee testimonials",
  description:
    "Discover career advancement at Nest Nepal with exciting job prospects. Join our skilled team for a fulfilling work environment, competitive perks, and growth opportunities.",
  alternates: {
    canonical: "career/",
  },

  openGraph: {
    title: "Join Our Team: Explore Careers at Nest Nepal",
    description:
      "Discover career advancement at Nest Nepal with exciting job prospects. Join our skilled team for a fulfilling work environment, competitive perks, and growth opportunities.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "career/",
  },
};

const ApplyNow = ({ params }) => {
  return (
    <>
      <Header />
      <Hero job_id={params.job_id} />
      <Footer />
    </>
  );
};

export default ApplyNow;
