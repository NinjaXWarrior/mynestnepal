import React from "react";

const SEOSchema = () => {
  const careerSchema = () => {
    return {
      __html: `
    {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What job opportunities are available at Nest Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nest Nepal offers career opportunities in web development, DevOps, graphic design, sales, business development, customer support, and technical support. We also provide paid internships for students and freshers seeking IT experience."
      }
    },
    {
      "@type": "Question",
      "name": "How can I apply for a job at Nest Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can apply directly through our Careers page, LinkedIn, or by emailing us. Each job listing includes details about responsibilities and skills required. Submit your CV, portfolio (if relevant), and a short cover letter. Follow our social media for real-time updates."
      }
    },
    {
      "@type": "Question",
      "name": "What qualifications and skills are required for positions at Nest Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Qualifications vary by role. Technical roles require programming and cloud skills, creative roles need design expertise and a strong portfolio, and business roles value communication and client understanding. Freshers and interns are welcome to apply as we value passion and adaptability."
      }
    },
    {
      "@type": "Question",
      "name": "Are there opportunities for career growth and advancement within Nest Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Nest Nepal supports growth through mentorship, certifications, and real-world projects. Both freshers and experienced professionals can develop technical and leadership skills while contributing to impactful projects."
      }
    },
    {
      "@type": "Question",
      "name": "What is the hiring process at Nest Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Our hiring process includes application submission, an initial screening call, technical tasks, and a final interview. Successful candidates receive an offer and onboarding guidance. Interns also receive stipends and mentorship."
      }
    },
    {
      "@type": "Question",
      "name": "How long does it take to get an interview after applying?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Candidates usually hear back within a week after applying. Timelines may vary depending on the role and application volume. We keep applicants informed throughout the process."
      }
    },
    {
      "@type": "Question",
      "name": "What is the work culture like at Nest Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nest Nepal promotes a collaborative and inclusive work culture with a focus on work-life balance. Employees receive mentorship, professional development opportunities, and the freedom to innovate while making a positive impact on Nepali businesses."
      }
    },
    {
      "@type": "Question",
      "name": "Are internships at Nest Nepal paid?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Internships at Nest Nepal are paid and provide real-world experience on live projects, mentorship from senior team members, and stipends to support interns as they kickstart their IT careers."
      }
    },
    {
      "@type": "Question",
      "name": "What benefits and perks does Nest Nepal offer?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nest Nepal offers competitive salaries, learning stipends for certifications, paid leave, team-building activities, retreats, and community engagement programs. We support professional growth and personal well-being."
      }
    },
    {
      "@type": "Question",
      "name": "How can I stay updated on new job openings at Nest Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Stay updated by checking our Careers page regularly, following Nest Nepal on LinkedIn and Facebook, and joining our Talent Pool to receive notifications of new job opportunities."
      }
    }
  ]
}
      `,
    };
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={careerSchema()}
      key="product-jsonld"
    />
  );
};

export default SEOSchema;
