import DomainSecureSection from "@/app/(domains)/domains/components/DomainSecureSection";

const HostingGrid = ({
  title = "Who Can Benefit from WordPress Hosting?",
  content1 = `Bloggers, small business owners, eCommerce stores, and agencies can all benefit from managed WordPress hosting. No technical expertise is needed, allowing you to focus entirely on your content and growth.`,
  content2 = "Anyone who wants a fast, secure, and reliable WordPress website without the technical headaches can benefit. We handle everything behind the scenes while you focus on growing your business successfully.",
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
