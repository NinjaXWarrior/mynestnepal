import DomainSecureSection from "@/app/(domains)/domains/components/DomainSecureSection";



const HostingGrid = ({
  title = "Who Can Benefit from Reseller Hosting in Nepal?",
  content1 = `Reseller hosting is an excellent choice for web development agencies, digital marketing companies, IT service providers, and entrepreneurs looking to offer hosting services under their own brand without investing in server infrastructure.`,
  content2 = "It is perfect for freelance developers who want to combine white-label hosting with their coding services, building steady recurring revenue streams while delivering comprehensive website solutions to all their clients from one single panel.",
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
