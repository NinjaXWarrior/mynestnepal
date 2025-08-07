import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function ImageCards() {
  return (
    <div className="my-12">
      <LeftRight
        title="Effortless Sales & Deal Management with Bigin"
        image="/images/optimized/zoho-bigin/leftright.png"
        alt="Effortless Sales & Deal Management with Bigin"
        des="Bigin by Zoho optimizes the process with a visual, easy-to-use, simple CRM designed for small businesses and startups. Track deals, organize workflows, and keep customer interactions centralized—all in one place!"
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Streamline Your Sales Process"
        subtitleColor="#0ECA6D"
        points={[
          {
            point:
              "Track deals faster and gain real-time insights into your sales process.",
          },
          {
            point:
              "Manage separate sales workflows, to ensure efficiency for teams.",
          },
          {
            point:
              "Manage, and track all customer interactions with easy follow-ups.",
          },
          {
            point:
              "Tailor your business needs to ensure a personalized experience.",
          },
        ]}
      />
      <RightLeft
        title="Access Your CRM On-The-Go with Bigin By Zoho"
        image="/images/optimized/zoho-bigin/rightleft.png"
        alt="Access Your CRM On-The-Go with Bigin By Zoho"
        des="Stay connected and in control of your business with Bigin by Zoho’s Mobile CRM & Cloud Access. Whether you're in the office or on the go, manage deals, track contacts, and collaborate seamlessly—anytime, anywhere!"
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Manage Deals Effortlessly"
        subtitleColor="#0ECA6D"
        points={[
          {
            point: "Manage deals, contacts, and tasks with your smartphone.",
          },
          {
            point:
              "Securely access your CRM from any device through our Clouds.",
          },
          {
            point: "Ensure data privacy using the Role-Based Access Control.",
          },
          {
            point:
              "Protect sensitive data with industry-leading security measures.",
          },
        ]}
      />
    </div>
  );
}

export default ImageCards;
