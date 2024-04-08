import FAQ from "@/components/reusables/FAQ";

function FAQS() {
  const menuItem = [
    {
      question: "What job opportunities are available at Nest Nepal?",
      answer: `The career page lists various job openings across different departments such as sales, marketing, customer support, technical roles, developer roles and more.`,
    },
    {
      question: "How can I apply for a job at Nest Nepal?",
      answer: `To apply for a job at Nest Nepal, simply click on the desired job listing on the career page and follow the instructions to submit your application online.`,
    },
    {
      question:
        "What qualifications and skills are required for positions at Nest Nepal?",
      answer: `Qualifications and required skills vary depending on the job role. Each job listing on the career page provides detailed information about the qualifications and skills necessary for the position.`,
    },
    {
      question:
        "Are there opportunities for career growth and advancement within Nest Nepal?",
      answer: `Yes, Nest Nepal is committed to providing opportunities for professional development and career advancement. Employees have access to training programs, mentorship, and internal promotion opportunities.`,
    },
    {
      question: "What is the company culture like at Nest Nepal?",
      answer: `Nest Nepal encourages a collaborative and inclusive work environment where creativity, innovation, and teamwork are valued. Employees are encouraged to share ideas and contribute to the company's growth.`,
    },
  ];
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
