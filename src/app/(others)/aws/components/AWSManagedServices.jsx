import ExpandingCardsSection from '@/components/reusables/ReusableExpandingCards';

const AWSManagedServices = () => {
  // AWS Managed Services data
  const services = [
    {
      id: '01',
      title: 'Manage Resources',
      description:
        'Streamline and organize your cloud infrastructure effortlessly with automated provisioning and resource management.',
      icon: '/images/optimized/aws/setting.svg',
    },
    {
      id: '02',
      title: 'Analyze Data',
      description:
        'Unlock insights from your operational data to optimize performance, reduce costs, and predict future resource needs.',
      icon: '/images/optimized/aws/setting.svg',
    },
    {
      id: '03',
      title: 'Deploy Applications',
      description:
        'Accelerate deployment cycles with automated pipelines, ensuring secure and compliant application delivery.',
      icon: '/images/optimized/aws/setting.svg',
    },
    {
      id: '04',
      title: 'Monitor Services',
      description:
        'Users have the ability to create, edit, and delete various cloud resources like virtual machines, storage containers, databases, and similar items.',
      icon: '/images/optimized/aws/setting.svg',
    },
  ];

  return (
    <ExpandingCardsSection
      heading="What are AWS Managed Services?"
      headingHighlight="AWS Managed Services?"
      subheading="AWS Managed Services is a collection of tools and services related to Amazon Web Services, or AWS."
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
      ctaLabel="Learn More"
      autoPlayMs={5000}
      cardClassName="bg-gradient-to-br from-[#FCD152] to-[#F47E32]"
      hoverClassName="bg-gradient-to-tl from-[#FCD152] to-[#F47E32]"
    />
  );
};

export default AWSManagedServices;