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
              "text": "The career page lists various job openings across different departments such as sales, marketing, customer support, technical roles, developer roles and more."
            }
          },
          {
            "@type": "Question",
            "name": "How can I apply for a job at Nest Nepal?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "To apply for a job at Nest Nepal, simply click on the desired job listing on the career page and follow the instructions to submit your application online."
            }
          },
          {
            "@type": "Question",
            "name": "What qualifications and skills are required for positions at Nest Nepal?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Qualifications and required skills vary depending on the job role. Each job listing on the career page provides detailed information about the qualifications and skills necessary for the position.
      "
            }
          },
          {
            "@type": "Question",
            "name": "Are there opportunities for career growth and advancement within Nest Nepal?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, Nest Nepal is committed to providing opportunities for professional development and career advancement. Employees have access to training programs, mentorship, and internal promotion opportunities."
            }
          },
          {
            "@type": "Question",
            "name": "What is the company culture like at Nest Nepal?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Nest Nepal encourages a collaborative and inclusive work environment where creativity, innovation, and teamwork are valued. Employees are encouraged to share ideas and contribute to the company's growth."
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
