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
    title: "Make your brand more recognizable and relatable to your community.",
  },
  {
    title:
      "Gain the trust of your audience by establishing a genuine local identity.",
  },
];
const VPSHostingGrid = ({
  Features = features2,
  title = "Fully Registered and Authorized Cloud Infrastructure Partner",
  content1 = (
    <div className="space-y-4">
      <p className="text-gray-600 leading-relaxed text-justify">
        As a fully registered and regulated corporate business entity in Nepal,
        Nest Nepal provides completely transparent cloud services. We eliminate
        purchasing risks by delivering official VAT invoices and local business
        accountability.
      </p>
      <p className="text-gray-600 leading-relaxed text-justify">
        Our properly managed server network operates under strict data security
        protocols, ensuring maximum application protection. Partnering with us
        grants your business top-tier cloud architecture backed by legally
        binding local service contracts.
      </p>
    </div>
  ),
  image = "/revamp/domains/Background.webp",
  btn_link = "https://myaccount.nestwebhost.com/cart.php?a=add&domain=register",
  btnText = "Buy a Domain",
}) => {
  return (
    <div className="container py-12">
      <DomainSecureSection
        reverse={false}
        title={title}
        content1={content1}
        link="#"
        // list={Features}
        image={image}
        linkShow={false}
        btnShow={true}
        btn_link={btn_link}
        btnText={btnText}
      />
    </div>
  );
};

export default VPSHostingGrid;
