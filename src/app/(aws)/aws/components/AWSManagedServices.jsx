"use client"
import ExpandingCardsSection from '@/components/reusables/ReusableExpandingCards';

const AWSManagedServices = () => {
  // AWS Managed Services data
  const services = [
    {
      id: '01',
      title: 'Compute Resources',
      description:
        'Launch virtual servers with EC2, run code without servers using Lambda, or deploy containerized applications with ECS and EKS.',
      icon: '/images/optimized/aws/setting.svg', // Update icon paths if necessary
    },
    {
      id: '02',
      title: 'Storage Resources',
      description:
        'Store and retrieve unlimited data with S3 for object storage, EBS for block storage, and Glacier for long-term archival.',
      icon: '/images/optimized/aws/setting.svg',
    },
    {
      id: '03',
      title: 'Database Resources',
      description:
        'Manage relational databases with RDS, NoSQL databases with DynamoDB, and in-memory caching with ElastiCache.',
      icon: '/images/optimized/aws/setting.svg',
    },
    {
      id: '04',
      title: 'Networking Resources',
      description:
        'Create secure cloud networks with VPC, deliver content globally with CloudFront, and manage DNS with Route 53.',
      icon: '/images/optimized/aws/setting.svg',
    },
  ];

  return (
    <ExpandingCardsSection
      id="services"
      heading="What are AWS Services?"
      headingHighlight="AWS Managed Services?"
      subheading="AWS Services are cloud computing tools offered by Amazon Web Services that help businesses build, deploy, and scale applications without managing physical servers."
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
      ctaLabel="Call Us"
      onCtaClick={() => {
        window.location.href = "tel:+977 9815111199";
      }} autoPlayMs={5000}
      cardClassName="bg-gradient-to-br from-[#FCD152] to-[#F47E32]"
      hoverClassName="bg-gradient-to-tl from-[#FCD152] to-[#F47E32]"
    />
  );
};

export default AWSManagedServices;