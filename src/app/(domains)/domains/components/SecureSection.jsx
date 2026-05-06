import SecureSectionReusable from "@/components/reusables/SecureSectionResuable";
import DomainSecureSection from "./DomainSecureSection";

const SecureSection = () => {
  const features = [
    {
      title: "Prevent unauthorized transfers and secure your domain ownership",
    },
    {
      title:
        "Keep your contact details to receive important security and renewal updates.",
    },
    {
      title:
        "Add an extra layer of protection to your domain account with 2FA.",
    },
    {
      title:
        "Regularly check for any suspicious changes to maintain control over your domain.",
    },
  ];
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

  return (
    <div className="container flex flex-col gap-16 lg:gap-20 my-16 lg:my-20">
      <DomainSecureSection
        reverse=" flex-col lg:flex-row-reverse"
        title={"Buy Your Domain with Confidence & Confidentiality"}
        content={
          "Secure your online identity with a domain registrar in Nepal you can trust. Buy your domain or global extensions confidently, with privacy protection, fast registration, and reliable local support."
        }
        link="#"
        list={features}
        image={"/images/optimized/domains/domain_secure1.svg"}
        linkShow={false}
        btnShow={true}
        btn_link={
          "https://myaccount.nestwebhost.com/cart.php?a=add&domain=register"
        }
        btnText="Buy a Domain"
      />
      <DomainSecureSection
        list={features2}
        link={"#"}
        linkShow={false}
        image={"/images/optimized/domains/domain_secure2.svg"}
        title={"Establish Authority with Local Domain Names"}
        content={
          "Boost your online presence with Nepal domain extensions. Register a .np domain or other local TLDs to build trust, credibility, and a strong local identity for your business."
        }
        btnShow={true}
        btn_link={"https://api.whatsapp.com/send?phone=9779815111199"}
        btnText="Contact Us"
      />
    </div>
  );
};

export default SecureSection;
