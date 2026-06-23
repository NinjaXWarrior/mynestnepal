import ExpandingCardsSection from '@/components/reusables/ReusableExpandingCards';

const GoogleManagedServices = () => {
  // Google Managed Services data
  const services = [
    {
      id: '01',
      title: 'Manage Resources',
      description:
        'Easily organize and control all your digital assets from one simple dashboard, making it effortless to scale storage, networking, and your virtual machines.',
      icon: '/images/optimized/aws/setting.svg',
    },
    {
      id: '02',
      title: ' Analyze Data',
      description:
  "Turn complex data into clear, actionable insights using Google's advanced analytics tools, enabling smarter and faster decisions that drive business growth.",
      icon: '/images/optimized/aws/setting.svg',
    },
    {
      id: '03',
      title: 'Monitor Services ',
      description:
        'Keep all your systems running at peak performance with real-time tracking. Quickly spot and fix potential technical problems fast before they impact users.',
      icon: '/images/optimized/aws/setting.svg',
    },
    {
      id: '04',
      title: 'Setup Applications ',
      description:
        'Launch your software projects quickly and reliably with very simple deployment tools. Cut down setup times and get your new products to market with zero delays.',
      icon: '/images/optimized/aws/setting.svg',
    },
  ];

  return (
    <ExpandingCardsSection
      heading="Why Choose Google Cloud Console in Nepal?"
      headingHighlight="Google Cloud Console"
      subheading="Effortlessly manage, analyze, and scale your website infrastructure using single dashboard "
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
      ctaLabel=" Call Now"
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