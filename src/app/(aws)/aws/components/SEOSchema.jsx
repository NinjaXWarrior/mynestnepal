import React from "react";

const SEOSchema = () => {
  const homepageSchema = () => {
    return {
      __html: `
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Why choose Nest Nepal for AWS hosting in Nepal?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Nest Nepal offers expertise in AWS services, personalized support, and a local presence, ensuring a seamless hosting experience tailored to the specific requirements of businesses in Nepal."
            }
          },
          {
            "@type": "Question",
            "name": "How can I get started with AWS hosting through Nest Nepal?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "To begin AWS hosting with Nest Nepal, contact or email Nest Nepal team, discuss your hosting requirements, and receive assistance with setting up and managing your AWS infrastructure."
            }
          },
          {
            "@type": "Question",
            "name": "What support services does Nest Nepal provide for AWS hosting clients?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Nest Nepal offers a range of support services, including assistance with AWS setup, troubleshooting, and guidance on optimizing AWS resources for performance and cost efficiency.
      "
            }
          },
          {
            "@type": "Question",
            "name": "Can Nest Nepal assist with the migration of existing websites to AWS?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, Nest Nepal can assist with the migration of your existing websites to AWS. Our team can provide guidance on planning and executing a smooth migration process."
            }
          },
          {
            "@type": "Question",
            "name": "Which AWS services are commonly used for hosting websites?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Commonly used AWS services for hosting websites include Amazon EC2 (Elastic Compute Cloud) for virtual servers, Amazon S3 (Simple Storage Service) for storage, and AWS Elastic Beanstalk for simplified deployment."
            }
          }, 
          {
            "@type": "Question",
            "name": "Are there specific AWS hosting plans available through Nest Nepal?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Nest Nepal offers customizable AWS hosting plans to suit different business needs. These plans may include features such as managed services, security enhancements, and scalability options."
            }
          },
          {
            "@type": "Question",
            "name": "How can I ensure data security on AWS in Nepal?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "AWS provides robust security measures, including encryption, identity and access management (IAM), and compliance certifications. Follow AWS security best practices, use SSL/TLS, and regularly update security policies."
            }
          },
          {
            "@type": "Question",
            "name": "What are the costs associated with AWS hosting?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "AWS operates on a pay-as-you-go model. Costs depend on the services used, data transfer, storage, and processing capacity. You can utilize the AWS Pricing Calculator to estimate costs based on your requirements."
            }
          },
          {
            "@type": "Question",
            "name": "What additional services does Nest Nepal offer in addition with AWS hosting?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Nest Nepal offers additional services such as performance optimization, backup solutions, and consulting to complement AWS hosting, ensuring an overall and efficient hosting environment."
            }
          },
          {
            "@type": "Question",
            "name": "What is the significance of AWS availability zones for hosting in Nepal?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "AWS offers various support plans, including basic free support and premium plans with 24/7 access to Cloud Support Engineers. Support can be accessed through the AWS Support Center."
            }
          },
      {
            "@type": "Question",
            "name": "How is AWS support provided in Nepal?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "AWS availability zones are isolated data centers within a region. Distributing resources across availability zones enhances fault tolerance and reliability. It ensures that your applications remain available even if one zone experiences issues."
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
      dangerouslySetInnerHTML={homepageSchema()}
      key="product-jsonld"
    />
  );
};

export default SEOSchema;
