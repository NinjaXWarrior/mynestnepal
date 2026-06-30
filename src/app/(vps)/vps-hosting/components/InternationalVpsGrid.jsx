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
  title = "Who can benefit from International VPS Hosting in Nepal?",
  content1 = (
    <div className="space-y-4">
      <p className="text-gray-600 leading-relaxed text-justify">
        This globally optimized VPS hosting is ideal for software export firms,
        e-commerce brands, digital marketing agencies, and scaling tech startups
        across Nepal that require a stable infrastructure to serve international
        audiences.
      </p>
      <p className="text-gray-600 leading-relaxed text-justify">
        Whether you are hosting an application targeted at users in the
        Americas, Europe, or Asia, or managing data-intensive APIs, our
        international cloud networks provide the low-latency, high-capacity
        bandwidth needed to run the business smoothly.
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
