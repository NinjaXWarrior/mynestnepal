import FAQ from "@/components/reusables/FAQ";

function FAQS() {
  const menuItem = [
  {
    question: "What is AWS and how can it benefit my business?",
    answer: "Amazon Web Services (AWS) is a leading cloud platform that provides secure, scalable, and cost-effective cloud computing services. Businesses can use AWS for hosting websites, running applications, storing data, and improving operational efficiency.",
  },
  {
    question: "Can I purchase AWS services through Nest Nepal?",
    answer: "Yes. Nest Nepal helps businesses in Nepal access AWS services, manage cloud resources, and receive local support for deployment, configuration, and ongoing cloud management.",
  },
  {
    question: "What AWS services does Nest Nepal support?",
    answer: "Nest Nepal can assist with AWS cloud servers (EC2), cloud storage (S3), databases, backups, networking, security solutions, and other AWS cloud infrastructure services based on your business requirements.",
  },
  {
    question: "Is AWS suitable for small and medium-sized businesses?",
    answer: "Yes. AWS offers flexible, pay-as-you-go pricing and scalable resources, making it suitable for startups, small businesses, and large enterprises alike.",
  },
  {
    question: "Can Nest Nepal help migrate my existing website or applications to AWS?",
    answer: "Yes. Our team can assist with planning, migration, deployment, and optimization to help move your websites, applications, or data to AWS with minimal disruption.",
  },
  {
    question: "Why choose Nest Nepal for AWS services in Nepal?",
    answer: "Nest Nepal provides local expertise, Nepali billing assistance, cloud consultation, migration support, and ongoing technical guidance to help businesses get the most value from AWS.",
  },
];
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
