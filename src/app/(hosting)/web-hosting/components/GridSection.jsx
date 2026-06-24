import DomainSecureSection from "@/app/(domains)/domains/components/DomainSecureSection";

  const features2 = [
    {
      title:
        "Connect directly with your local market by choosing the right extension.",
    },
    {
      title:
        "Improve your SEO rankings by targeting domain extensions for your local audience.",
    },
    {
      title:
        "Make your brand more recognizable and relatable to your community.",
    },
    {
      title:
        "Gain the trust of your audience by establishing a genuine local identity.",
    },
  ];
const HostingGrid = ({
    Features= features2,
    title="Buy Your Domain with Confidence & Confidentiality",
    content="Secure your online identity with a domain registrar in Nepal you can trust. Buy your domain or global extensions confidently, with privacy protection, fast registration, and reliable local support.",
    image="/revamp/domains/Background.webp",
    btn_link="https://myaccount.nestwebhost.com/cart.php?a=add&domain=register",
    btnText="Buy a Domain"
}) => {



  return (
    <div className="container py-12">
 
      <DomainSecureSection
        reverse={false}
        title={title}
        content={content}
        link="#"
        list={Features}
        image={image}
        linkShow={false}
        btnShow={true}
        btn_link={btn_link}
        btnText={btnText}
      />
    </div>
  );
};

export default HostingGrid;
