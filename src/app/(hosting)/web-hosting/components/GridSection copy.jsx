import DomainSecureSection from "@/app/(domains)/domains/components/DomainSecureSection";



const HostingGrid = ({
  title = "Who Can Benefit from Python Hosting?",
  content1 = `Python hosting is perfect for developers, startups, businesses, and educational institutions that require a high-performance environment for building, hosting, and scaling Python-powered websites and web applications.  `,
  content2 = "Whether you are building a Django website, Flask application, automation script, or custom web solution, our Python hosting provides the performance, security, and support required to run your projects successfully.",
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
