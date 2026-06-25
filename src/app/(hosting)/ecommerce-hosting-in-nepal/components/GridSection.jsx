import DomainSecureSection from "@/app/(domains)/domains/components/DomainSecureSection";



const HostingGrid = ({
  title = "Who Can Benefit from eCommerce Hosting?",
  content1 = `Growing online stores, digital marketplaces, and payment gateways benefit greatly from e-commerce hosting. High-traffic retail brands can comfortably manage thousands of daily customers while maintaining fast checkout & smooth transactions.`,
  content2 = "Local startups, corporate enterprises, and web agencies also gain a major advantage. Faster website performance directly boosts search engine rankings, lowers shopping cart abandonment, and builds strong consumer trust across the market.",
  image = "/revamp/domains/Background.webp",
  btn_link = "https://myaccount.nestwebhost.com/cart.php?a=add&domain=register",
  btnText = "Check Plans",
}) => {


  return (
    <div className="container py-12">
 
      <DomainSecureSection
        reverse={false}
        title={title}
        content1={content1}
        content2={content2}
        link="#"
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
