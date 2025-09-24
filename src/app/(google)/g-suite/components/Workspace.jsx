import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12">
      <LeftRight
        title="Google Workspace for Smarter Collaboration"
        image="/images/optimized/g-suite/leftright.png"
        alt="Google Workspace"
        des="Give your team the communication tools and seamless collaboration they need. Google Workspace handles everything - from emails to live document editing - keeping your team connected and productive no matter where they're working from."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Streamline Your Team's Workflow"
        points={[
          {
            point:
              "<b>Email and scheduling in one place -</b> manage everything without jumping between apps.",
          },
          {
            point:
              "<b>Work together from anywhere -</b> edit docs, sheets, and presentations with your team in real-time.",
          },
          {
            point:
              "<b>Safe file sharing -</b> store and share files securely in the cloud without worry.",
          },
          {
            point:
              "<b>Video meetings that work -</b> Google Meet makes virtual meetings actually functional.",
          },
        ]}
      />
      <RightLeft
        title="Google Workspace for Business Productivity"
        image="/images/optimized/g-suite/rightleft.png"
        alt="Google Workspace for Business Productivity"
        des="One-stop productivity suites to manage the operations of business without any hurdle. Google Workspace keeps businesses of all sizes running efficiently and fast with secure cloud storage, easy administration, and advanced protection."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Boost Your Team's Productivity"
        points={[
          {
            point:
              "<b>Manage users and permissions easily -</b> one admin console controls everything.",
          },
          {
            point:
              "<b>Data stays locked down -</b> Google's encryption keeps sensitive information safe.",
          },
          {
            point:
              "<b>Work from your phone -</b> access emails and files anywhere with mobile apps.",
          },
          {
            point:
              "<b>Get help when you need it -</b> 24/7 support keeps your business running smoothly.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
