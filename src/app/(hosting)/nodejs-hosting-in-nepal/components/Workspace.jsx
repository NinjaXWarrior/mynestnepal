import SecureSectionReusable from "@/components/reusables/SecureSectionResuable";

const workSpace = () => {
  // High-Speed Node.js Performance
  // Experience blazing-fast execution for JavaScript applications and APIs.
  // - High-speed SSD storage for rapid data access.
  // - Event-driven architecture tuning.
  // - Low-latency global delivery.

  // Scalable & Future-Ready Infrastructure
  // Easily expand as your website traffic and content grow.
  // - Simple resource upgrades any time.
  // - Handles traffic spikes without slowdown.
  // - Flexible CPU, RAM & storage options.
  // - Reliable multi-layer infrastructure.

  const features = [
    { title: "High-speed SSD storage for rapid data access." },
    { title: "Event-driven architecture tuning." },
    { title: "Low-latency global delivery." },
  ];

  const features2 = [
    { title: "Simple resource upgrades any time." },
    { title: "Handles traffic spikes without slowdown." },
    { title: "Flexible CPU, RAM & storage options." },
    { title: "Reliable multi-layer infrastructure." },
  ];

  return (
    <div className="container flex flex-col gap-16 lg:gap-20 my-16 lg:my-20">
      <SecureSectionReusable
        list={features}
        link={"#"}
        linkShow={false}
        image="/images/optimized/nodejs/workSpaceRight.webp"
        title={"High-Speed Node.js Performance"}
        content={
          "Experience blazing-fast execution for JavaScript applications and APIs."
        }
        checkBg="bg-[#04892E]"
        btnShow={true}
        // btn_link={"https://api.whatsapp.com/send?phone=9779815111199"}
        btn_link={"#plans"}
        btnText="Check Plans"
        btnclassName="bg-[#04892E] text-white"
      />
      <SecureSectionReusable
        reverse=" flex-col lg:flex-row-reverse"
        title={"Scalable & Future-Ready Infrastructure"}
        content={"Easily expand as your website traffic and content grow."}
        link="#"
        list={features2}
        image="/images/optimized/nodejs/workSpaceRight.webp"
        linkShow={false}
        checkBg="bg-[#04892E]"
        btnShow={true}
        btn_link={"#plans"}
        btnText="Check Plans"
        btnclassName="bg-[#04892E] text-white"
      />
    </div>
  );
};

export default workSpace;
