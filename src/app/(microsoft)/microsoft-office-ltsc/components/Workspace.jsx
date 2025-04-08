import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12">
      <LeftRight
        title="Lifetime Access to Office Suite By Just Paying Once with LSTC 2024"
        image="/images/microsoft/leftright.png"
        alt="Optimized Hosting"
        des="Microsoft Office LTSC is a one-time purchase model, allowing users to access the full suite of Office applications without any recurring subscription fees. Unlike Microsoft 365, which requires monthly or yearly payments, Office LTSC provides a lifetime license, making it a cost-effective and reliable choice for businesses, professionals, and organizations."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Stable and Secure Long-Term Support"
        points={[
          {
            point:
              "A cost-effective investment for businesses avoiding ongoing expenses.",
          },
          {
            point:
              "Long-term reliability, stability, and support without frequent updates.",
          },
          {
            point:
              "Enhanced stability as there’s no disruption of workflows due to unexpected updates.",
          },
          {
            point:
              "Ideal for companies, government offices, and professionals who need long-term software without continuous feature changes or cloud reliance.",
          },
        ]}
      />
      <RightLeft
        title="Work Anytime & Anywhere With Office LSTC 2024’s Full Offline Access"
        image="/images/microsoft/rightleft.png"
        alt="Empowering Innovation with Microsoft Azure"
        des="Microsoft Office LSTC is ideally best for businesses, government agencies, and organizations operating in restricted or disconnected environments due to its offline functionality. Unlike Microsoft 365, which relies heavily on cloud services, Office LTSC 2024 can be installed, activated, and used without an internet connection after initial setup."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Reliable and Efficient Productivity"
        points={[
          {
            point:
              "Work together with your team on documents, spreadsheets, and presentations",
          },
          {
            point:
              "Access your files from any device, at any time, with OneDrive integration.",
          },
          {
            point:
              "Enjoy peace of mind knowing your work is saved automatically in the cloud.  ",
          },
          {
            point:
              "Track changes and revert to earlier versions of documents with ease.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
