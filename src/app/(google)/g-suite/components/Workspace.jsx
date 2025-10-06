import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12">
      <LeftRight
        title="Google Workspace for Smarter Collaboration"
        image="/images/optimized/g-suite/leftright.png"
        alt="Google Workspace"
        des="Give your team the communication tools and seamless collaboration they need. Google Workspace covers it all, from emails to real-time documentation, to keep a team connected and productive from anywhere."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Streamline Your Team's Workflow"
        points={[
          {
            point:
              "Manage emails and schedules within a single integrated solution with ease.",
          },
          {
            point:
              "Collaborate on documents, spreadsheets, and presentations from anywhere.",
          },
          {
            point:
              "Securely access and share files using cloud-based storage solutions.",
          },
          {
            point:
              "Set up virtual meetings using the excellent features of Google Meet.",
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
              "Easily control user and permission settings using a single admin console.",
          },
          {
            point:
              "Protect sensitive data using Google’s advanced encryption technologies.",
          },
          {
            point:
              "Access emails and files anytime with mobile-friendly applications.",
          },
          {
            point:
              "Receive 24/7 expert support for uninterrupted business productivity.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
