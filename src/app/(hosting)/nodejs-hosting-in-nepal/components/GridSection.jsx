import DomainSecureSection from "@/app/(domains)/domains/components/DomainSecureSection";



const HostingGrid = ({
  title = "Who Can Benefit from Node.js Hosting?",
  content1 = `Node.js developers, startups, agencies, and businesses building real-time applications, APIs, or microservices will find Node.js hosting ideal. It is also great for teams working with Express, NestJS, or any other Node.js framework.`,
  content2 = "If you are beginning a new project or expanding an existing application, Node.js hosting provides you with all the speed and scalability required without any technological worries. Just dependable hosting.",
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
