import SecureSectionReusable from "@/components/reusables/SecureSectionResuable";

const SecureSection = () => {
  const features = [
    {
      title:
        "Enjoy high-quality video and audio calling options for clear communication.",
    },
    {
      title:
        "Share your screen for better presentations and seamless team collaboration.",
    },
    {
      title:
        "Fully integrate with Zoho apps to streamline and enhance business workflows.",
    },
    {
      title: "Have secure meetings with up to 100 participants effortlessly.",
    },
  ];
  const features2 = [
    {
      title:
        "Instantly send messages to discuss quick tasks and boost team productivity.",
    },
    {
      title:
        "Organize your workspace by creating dedicated channels for teams, projects, or topics.",
    },
    {
      title:
        "Assign tasks effortlessly and track workflows directly within the platform.",
    },
    {
      title:
        "Share files securely and collaborate with your team in real-time.",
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
        image={"/images/optimized/zoho/zohosecure1.png"}
        title={"Seamless Collaboration with Zoho Meetings"}
        content={
          "Zoho Meetings is an ideal platform for bridging communication and collaboration gaps. It enhances efficiency by offering a rich set of tools to connect users, colleagues, clients, and teams, boosting productivity and ensuring smooth operations."
        }
        btnShow={true}
        btn_link={"https://api.whatsapp.com/send?phone=9779815111199"}
        btnText="Contact Now"
        btnclassName="bg-[#DD3535] text-white"
        checkBg={"bg-[#DD3535]"}
      />
      <SecureSectionReusable
        reverse=" flex-col lg:flex-row-reverse"
        title={"Unleash the Power of Zoho Connect"}
        content={
          "Zoho Connect is a team collaboration platform that helps keep teams engaged and productive. It combines messaging, task management, and file sharing into one unified space, streamlining communication and collaboration."
        }
        link="#"
        list={features2}
        image={"/images/optimized/zoho/zohosecure2.png"}
        linkShow={false}
        btnShow={true}
        btn_link={"https://api.whatsapp.com/send?phone=9779815111199"}
        btnText="Contact Now"
        btnclassName="bg-[#DD3535] text-white"
        checkBg={"bg-[#DD3535]"}
      />
    </div>
  );
};

export default SecureSection;
