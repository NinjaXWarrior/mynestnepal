import DomainSecureSection from "@/app/(domains)/domains/components/DomainSecureSection";



const HostingGrid = ({
  title = "Who Can Benefit from Cloud Hosting in Nepal?",
  content1 = `Cloud hosting is optimized for startups, enterprises, developers, agencies, and growing businesses that require scalable resources, high availability, and reliable performance for modern web applications.`,
  content2 = "It is perfect for SaaS platforms, mobile app backends, eCommerce systems, APIs, enterprise dashboards, and other applications that require high availability, reliable performance, and seamless scalability.",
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
