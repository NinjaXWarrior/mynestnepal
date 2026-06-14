import SecureSectionReusable from "@/components/reusables/SecureSectionResuable";
import microsoftPartnerData from "@/data/microsoft-partner.json";

const SecureSection = () => {
  const { sections } = microsoftPartnerData.secure_section;

  return (
    <div className="container flex flex-col gap-16 lg:gap-20 my-16 lg:my-20">
      {sections.map((section, index) => (
        <SecureSectionReusable
          key={index}
          list={section.features}
          link={"#"}
          linkShow={false}
          image={section.image}
          title={section.title}
          content={section.content}
          checkBg={section.checkBg}
          btnclassName={section.btnClass}
          tagColor={section.tagColor}
          btnShow={true}
          btn_link={section.btn_link}
          btnText={section.btnText}
          tag={section.tag}
          reverse={section.reverse ? "flex-col lg:flex-row-reverse" : undefined}
        />
      ))}
    </div>
  );
};

export default SecureSection;