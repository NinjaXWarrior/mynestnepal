import FAQ from "@/components/reusables/FAQ";

function FAQS() {
  const menuItem = [
    {
      question: "What job opportunities are available at Nest Nepal?",
      answer: `Nest Nepal offers a wide range of career opportunities across web development, DevOps, graphic design, sales, business development, customer support, and technical support roles. We also provide paid internships for students and freshers seeking hands-on IT experience.`,
    },
    {
      question: "How can I apply for a job at Nest Nepal?",
      answer: `You can apply directly through our Careers page, LinkedIn, or by emailing us. Each job listing provides detailed information about the responsibilities & required skills. Simply submit your CV, portfolio (if relevant), and a short cover letter highlighting your interest. Our team reviews all applications carefully to find the best match. For real-time updates, you can also follow us on our social media pages.`,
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
      question: "How can I stay updated on new job openings at Nest Nepal?",
      answer: `The best way to stay informed is by regularly checking our Careers page. You can also follow Nest Nepal on LinkedIn and Facebook for real-time announcements and job posting updates. Candidates can also join our Talent Pool to receive notifications when new opportunities match their skills.`,
    },
  ];

  return (
    <section>
      <FAQ menuItem={menuItem} title="Career Related FAQs" />
    </section>
  );
}

export default FAQS;
