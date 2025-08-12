import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12">
      <LeftRight
        title="Welcome to The New Way To Cloud"
        image="/images/optimized/google-partner/leftright.png"
        alt="Optimized Hosting"
        des="Step beyond the status quo with Google Cloud Console—your command center for smarter, faster cloud management through Google Cloud Platform:"
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        // subtitle="Effortless Scalability and Security"
        points={[
          {
            point:
              "Centralized control of cloud storage, billing, and GCP resources.",
          },
          {
            point: "Get real-time, AI-driven insights for smarter decisions.",
          },
          {
            point: "Boost teamwork with Google Workspace integration.",
          },
          {
            point:
              "Scale confidently with secure, future-ready infrastructure.",
          },
        ]}
      />
      <RightLeft
        title="It’s the Perfect Time to Move Your Business Forward"
        image="/images/optimized/google-partner/rightleft.png"
        alt="Empowering Innovation with Microsoft Azure"
        des="Join the growing number of businesses in Nepal transforming with Google Workspace—powered by Nest Nepal, your trusted Google Cloud Partner in Nepal."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        // subtitle="Next-Gen Cloud Infrastructure"
        points={[
          {
            point:
              "Migrate to Google Workspace with expert support and zero downtime.",
          },
          {
            point:
              "Unlock tools like Gmail, Drive, Meet, and Docs to boost collaboration.",
          },
          {
            point:
              "Enjoy tailored setup, training, and ongoing management by certified pros.",
          },
          {
            point:
              "Get local billing, consultation, and enterprise-level support in Nepal.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
