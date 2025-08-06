import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function Workspace() {
  return (
    <div className="my-12">
      <LeftRight
        title="Streamlined Cloud Management with Google Cloud Console"
        image="/images/optimized/google-cloud-console/leftright.png"
        alt="Streamlined Cloud Management with Google Cloud Console"
        des="Google Cloud Console simplifies the complexities of cloud management, helping you stay productive and organized. Whether you're working on a small project or managing a large enterprise system, it offers the right tools to ensure your success."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Maximize Your Data Potential"
        points={[
          {
            point:
              "Get a real-time view of your cloud resources and performance metrics to run operations more efficiently.",
          },
          {
            point:
              "Save time and avoid hassle with resources that can be created, modified, and scaled up in just a few clicks.",
          },
          {
            point:
              "Stay secure with built-in security features designed to meet global industry standards.",
          },
          {
            point:
              "Personalize your console by creating and configuring dashboards tailored to your business needs and priorities.",
          },
        ]}
      />
      <RightLeft
        title="Empower Your Data Strategy with Google Cloud Console"
        image="/images/optimized/google-cloud-console/rightleft.png"
        alt="Empower Your Data Strategy with Google Cloud Console"
        des="Revamp the way you manage and consume data with Google Cloud Console's rich tools. This solution will help businesses harness the potential of their data while infusing advanced AI capabilities across operational transactions to data-driven innovation."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Transform Your Data Management"
        points={[
          {
            point:
              "Centralize lifecycle management of your data across platforms and applications to streamline operations seamlessly.",
          },
          {
            point:
              "Harness the power of pre-built or custom machine learning models to extract actionable insights and drive innovation.",
          },
          {
            point:
              "Ensure smooth data flow across various tools, systems, and platforms.  ",
          },
          {
            point:
              "Protect your data with best-in-class encryption, role-based access controls, and continuous security updates.",
          },
        ]}
      />
    </div>
  );
}

export default Workspace;
