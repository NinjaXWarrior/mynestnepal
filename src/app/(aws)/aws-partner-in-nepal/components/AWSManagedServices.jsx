import ExpandingCardsSection from '@/components/reusables/ReusableExpandingCards';

const AWSManagedServices = () => {
  // AWS Managed Services data
const services = [
  {
    id: '01',
    title: 'Manage Resources',
    description:
      'Users have the ability to create, edit, and delete various cloud resources like virtual machines, storage containers, databases, and similar items.',
    icon: '/images/optimized/aws/service1.svg', 
  },
  {
    id: '02',
    title: 'Analyze Data',
    description:
      "Utilize Google Cloud's analytics and machine learning tools, including BigQuery for large datasets and AI/ML APIs for integrating machine learning.",
    icon: '/images/optimized/aws/service2.svg',
  },
  {
    id: '03',
    title: 'Monitor Services',
    description:
      'It provides tools for monitoring the performance and health of deployed services, including logs, metrics, and other diagnostic information.',
    icon: '/images/optimized/aws/service3.svg',
  },
  {
    id: '04',
    title: 'Deploy Applications',
    description:
      'Users deploy and manage applications on Google Cloud, utilizing services such as Google App Engine, Kubernetes Engine, and other resources.',
    icon: '/images/optimized/aws/service4.svg',
  },
];
  return (
    <ExpandingCardsSection
      heading="What are AWS Managed Services?"
      headingHighlight="AWS Managed Services?"
      subheading="AWS Managed Services is a collection of tools and services related to Amazon Web Services which ensures that the large and small businesses are able to make use of the features and capabilities offered by AWS in the first place."
      items={services}
      highlightColor="#F18C46"
      accentColor="#E07A43"
      accentHover="#c96935"
      cardBgFrom="#FCD152"
      cardBgTo="#F47E32"
      supportBgIcon="#FFF3E9"
      supportTitle="24/7 support"
      supportLink="#support"
      supportLinkText="Support Center"
      supportIcon="/images/optimized/aws/chat.svg"
      ctaLabel="Contact Us"
      autoPlayMs={5000}
      cardClassName="bg-gradient-to-br from-[#FCD152] to-[#F47E32]"
      hoverClassName="bg-gradient-to-tl from-[#FCD152] to-[#F47E32]"
    />
  );
};

export default AWSManagedServices;