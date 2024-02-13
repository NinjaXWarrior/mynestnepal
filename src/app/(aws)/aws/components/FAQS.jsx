import FAQ from "@/components/reusables/FAQ";

function FAQS() {
  const menuItem = [
    {
      question: "Why choose Nest Nepal for AWS hosting in Nepal?",
      answer: `Nest Nepal offers expertise in AWS services, personalized support, and a local presence, ensuring a seamless hosting experience tailored to the specific requirements of businesses in Nepal.`,
    },
    {
      question: "How can I get started with AWS hosting through Nest Nepal?",
      answer: `To begin AWS hosting with Nest Nepal, contact or email their team, discuss your hosting requirements, and receive assistance with setting up and managing your AWS infrastructure.`,
    },
    {
      question:
        "What support services does Nest Nepal provide for AWS hosting clients?",
      answer: `Nest Nepal offers a range of support services, including assistance with AWS setup, troubleshooting, and guidance on optimizing AWS resources for performance and cost efficiency.`,
    },
    {
      question:
        "Can Nest Nepal assist with the migration of existing websites to AWS?",
      answer: `Yes, Nest Nepal can assist with the migration of your existing websites to AWS. Our team can provide guidance on planning and executing a smooth migration process.`,
    },
    {
      question: "Which AWS services are commonly used for hosting websites?",
      answer: `Commonly used AWS services for hosting websites include Amazon EC2 (Elastic Compute Cloud) for virtual servers, Amazon S3 (Simple Storage Service) for storage, and AWS Elastic Beanstalk for simplified deployment.`,
    },
    {
      question:
        "Are there specific AWS hosting plans available through Nest Nepal?",
      answer: `Nest Nepal offers customizable AWS hosting plans to suit different business needs. These plans may include features such as managed services, security enhancements, and scalability options.`,
    },
    {
      question: "How can I ensure data security on AWS in Nepal?",
      answer: `AWS provides robust security measures, including encryption, identity and access management (IAM), and compliance certifications. Follow AWS security best practices, use SSL/TLS, and regularly update security policies.`,
    },
    {
      question: "What are the costs associated with AWS hosting?",
      answer: `AWS operates on a pay-as-you-go model. Costs depend on the services used, data transfer, storage, and processing capacity. You can utilize the AWS Pricing Calculator to estimate costs based on your requirements.`,
    },
    {
      question:
        "What additional services does Nest Nepal offer in addition with AWS hosting?",
      answer: `Nest Nepal offers additional services such as performance optimization, backup solutions, and consulting to complement AWS hosting, ensuring an overall and efficient hosting environment.`,
    },
    {
      question: "How is AWS support provided in Nepal?",
      answer: `AWS offers various support plans, including basic free support and premium plans with 24/7 access to Cloud Support Engineers. Support can be accessed through the AWS Support Center.`,
    },
    {
      question:
        "What is the significance of AWS availability zones for hosting in Nepal?",
      answer: `AWS availability zones are isolated data centers within a region. Distributing resources across availability zones enhances fault tolerance and reliability. It ensures that your applications remain available even if one zone experiences issues.`,
    },
  ];
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
