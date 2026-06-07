import ExpandingCardsSection from '@/components/reusables/ReusableExpandingCards';

const GoogleManagedServices = () => {
  // Google Managed Services data
  const services = [
    {
      id: '01',
      title: 'Lore Ispsum',
      description:
        'Streamline and organize your cloud infrastructure effortlessly with automated provisioning and resource management.',
      icon: '/images/optimized/aws/setting.svg',
    },
    {
      id: '02',
      title: 'Lore Ispsum',
      description:
        'Unlock insights from your operational data to optimize performance, reduce costs, and predict future resource needs.',
      icon: '/images/optimized/aws/setting.svg',
    },
    {
      id: '03',
      title: 'Lore Ispsum',
      description:
        'Accelerate deployment cycles with automated pipelines, ensuring secure and compliant application delivery.',
      icon: '/images/optimized/aws/setting.svg',
    },
    {
      id: '04',
      title: 'Lore Ispsum',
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
      highlightColor="#1A73E8"
      accentColor="#1A73E8"
      accentHover="#c96935"
      cardBgFrom="#AC87EB66"
      cardBgTo="#217BFE66"
      supportBgIcon="#fff"
      supportTitle="24/7 support"
      supportLink="#support"
      supportLinkText="Support Center"
      supportIcon="/images/optimized/aws/chat.svg"
      ctaLabel="Learn More"
      autoPlayMs={5000}
      cardClassName='bg-gradient-to-t
  from-blue-500/40
  via-violet-400/40
  to-rose-500/40
  bg-white'
      hoverClassName='bg-gradient-to-b
  from-blue-500/40
  via-violet-400/40
  to-rose-500/40
  bg-white'
    />
  );
};

export default GoogleManagedServices;