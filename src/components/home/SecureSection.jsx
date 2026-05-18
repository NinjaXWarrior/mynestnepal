import SecureSectionReusable from "../reusables/SecureSectionResuable";

const SecureSection = () => {

  const features = [
    {
      title: "Our website stays online with minimal downtime.",
    },
    {
      title: "Stable and protected hosting infrastructure.",
    },
    {
      title: "Keep visitors connected 24/7.",
    },
  ];
  const features2 = [
    {
      title: "SSL certificate with every cloud hosting plan.",
    },
    {
      title: "Protect data with HTTPS encryption.",
    },
    {
      title: "Improve trust and search visibility.",
    },
  ];

  const services = [
    {
      title: "DDoS Protection",
      desc: "Our hosting includes robust DDoS protection to keep your website safe from malicious traffic and attacks, ensuring uninterrupted service for your visitors.",
      img: "/images/secure/ddos.png",
      link: "#",
    },
  ];
  return (
    <div className="container flex flex-col gap-16 lg:gap-20 my-16 lg:my-20">
      <SecureSectionReusable
        list={features}
        link={"#"}
        linkShow={false}
          image={"/revamp/home/uptime-gurantee.webp"}
        title={" 99.99% Uptime Guarantee for Web Hosting in Nepal"}
        content={
          "Your website stays online around the clock with our rock-solid 99.99% uptime hosting, powered by secure cloud infrastructure in Nepal. No interruptions, no lost customers, just smooth performance every day."
        }
        btnShow={true}
        btn_link={"/web-hosting/#plans"}
        btnText="Explore Web Hosting Plans"
      />
      <SecureSectionReusable
        reverse=" flex-col lg:flex-row-reverse"
        title={"Free SSL Certificates on All Cloud Hosting Plans"}
        content={
          "Every Nest Nepal cloud-hosting plan includes a trusted SSL certificate to keep your data secure and build confidence with customers. Safe browsing, better rankings, and stronger protection automatically included."
        }
        link="#"
        list={features2}
        image={"/revamp/home/ddos-protection.webp"}
        linkShow={false}
        btnShow={true}
        btn_link={"/cloud-hosting/#plans"}
        btnText="View Cloud Hosting Plans"
      />
    </div>
  );
};

export default SecureSection;