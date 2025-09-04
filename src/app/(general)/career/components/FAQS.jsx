import FAQ from "@/components/reusables/FAQ";

function FAQS() {
  const menuItem = [
    {
      question: "What job opportunities are available at Nest Nepal?",
      answer: `Nest Nepal offers a wide range of career opportunities across web development, DevOps, graphic design, sales, business development, customer support, and technical support roles. We also provide paid internships for students and freshers seeking hands-on IT experience.`,
    },
    {
      question: "How can I apply for a job at Nest Nepal?",
      answer: `You can apply directly through our Careers page, LinkedIn, or by emailing us. Each job listing provides detailed information about the responsibilities & required skills. Simply submit your CV, portfolio (if relevant), and a short cover letter highlighting your interest. 
Our team reviews all applications carefully to find the best match. For real-time updates, you can also follow us on our social media pages.`,
    },
    {
      question:
        "What qualifications and skills are required for positions at Nest Nepal?",
      answer: `Requirements vary depending on the role. For technical positions such as web developer or DevOps, we look for proficiency in programming languages, familiarity with cloud tools, and problem-solving abilities. Creative roles like graphic design require a strong portfolio and proficiency with relevant design tools. For business and support roles, excellent communication skills and an understanding of client needs are important. Freshers and interns are encouraged to apply even if they are early in their careers, as we value passion, adaptability, and willingness to learn.`,
    },
    {
      question:
        "Are there opportunities for career growth and advancement within Nest Nepal?",
      answer: `Absolutely.  Nest Nepal supports growth through mentorship, encouragement, certifications, and real-world projects. Freshers and experienced professionals can develop technical and leadership skills while contributing to projects that impact Nepali businesses.`,
    },
    {
      question: "What is the hiring process at Nest Nepal?",
      answer: `Our hiring process is transparent and simple: submit your application, attend an initial screening call, complete any technical tasks, and go through a final interview. Successful candidates receive an offer and onboarding guidance. Interns and freshers are also integrated into the team and receive stipends for their contributions.`,
    },
    {
      question: "How long does it take to get an interview after applying?",
      answer: `Candidates typically hear back within a week after submitting their application. The timeline can vary depending on the role and number of applications. Throughout the process, we aim to keep candidates informed and provide timely feedback.`,
    },
    {
      question: "What is the work culture like at Nest Nepal?",
      answer: `Nest Nepal fosters a collaborative, inclusive, and supportive work environment. We prioritize work-life balance and provide mentorship and professional development opportunities. Employees are encouraged to innovate, share ideas, and contribute to making a positive impact on Nepali businesses and communities.`,
    },
    {
      question: "Are internships at Nest Nepal paid?",
      answer: `Yes, our internship opportunities are paid. Interns gain hands-on experience working on live projects, receive mentorship from senior team members, and are provided stipends to support their contributions. Internships at Nest Nepal are an excellent way for students and freshers to kickstart their careers in IT while learning industry best practices.`,
    },
    {
      question: "What benefits and perks does Nest Nepal offer?",
      answer: `Nest Nepal offers competitive salaries, learning stipends for certifications and training, and paid leave for Nepal-based employees. We also organize team-building activities, retreats, community engagement programs, and support a culture of recognition and feedback. These perks ensure our employees thrive both professionally and personally.`,
    },
    {
      question: "How can I stay updated on new job openings at Nest Nepal?",
      answer: `The best way to stay informed is by regularly checking our Careers page. You can also follow Nest Nepal on LinkedIn and Facebook for real-time announcements and job posting updates. Candidates can also join our Talent Pool to receive notifications when new opportunities match their skills.`,
    },
  ];
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
