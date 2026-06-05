import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12">
      <RightLeft
        title="Work Anytime & Anywhere With Office LSTC 2024’s Full Offline Access"
        image="/revamp/microsoft/office.webp"
        alt="Office LSTC 2024’s Full Offline Access"
        des="Microsoft Office LSTC is ideally best for businesses, government agencies, and organizations operating in restricted or disconnected environments due to its offline functionality. Unlike Microsoft 365, which relies heavily on cloud services, Office LTSC 2024 can be installed, activated, and used without an internet connection after initial setup."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Reliable and Efficient Productivity"
        points={[
          {
            point: "Collaborate on docs, sheets, and slides effortlessly",
          },
          {
            point: "Access files anytime with OneDrive integration",
          },
          {
            point: "Auto-save ensures your data is always safe",
          },
          {
            point: "Easily track changes and restore previous versions",
          },
        ]}
        buttonBg="lts-btn"
        iconColor="#0078D4"
        imageContainerClass="bg-gradient-to-br from-[#BD75FD2E] via-[#6A8FD9] to-[#0078D48A] p-4 rounded-xl overflow-hidden max-h-full!"
      />
      <LeftRight
        title="Lifetime Access to Office Suite By Just Paying Once with LSTC 2024"
        image="/revamp/microsoft/menu.webp"
        alt="LSTC 2024"
        des="Microsoft Office LTSC is a one-time purchase model, allowing users to access the full suite of Office applications without any recurring subscription fees. Unlike Microsoft 365, which requires monthly or yearly payments, Office LTSC provides a lifetime license, making it a cost-effective and reliable choice for businesses, professionals, and organizations."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Stable and Secure Long-Term Support"
        points={[
          {
            point:
              "Cost-effective investment with a one-time software purchase and no subscriptions.",
          },
          {
            point: "Enjoy stable, reliable performance with minimal updates.",
          },
          {
            point:
              "Uninterrupted workflows as no unexpected updates or changes occur frequently.",
          },
          {
            point:
              "Ideal for businesses focusing on stability, especially government and enterprise uses.",
          },
        ]}
        buttonBg="lts-btn"
        iconColor="#0078D4"
        imageContainerClass="bg-gradient-to-br from-[#BD75FD2E] via-[#6A8FD9] to-[#0078D48A] p-4 rounded-xl overflow-hidden max-h-full!"
      />

    </div>
  );
}

export default optimize;
