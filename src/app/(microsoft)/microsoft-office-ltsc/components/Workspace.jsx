import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12">
      <LeftRight
        title="All-in-One Suite with Powerful Features"
        image="/images/microsoft/leftright.png"
        alt="Optimized Hosting"
        des="Microsoft Office 2024 redefines productivity with advanced tools that streamline work processes. Whether creating documents, managing data, or collaborating with teams, Office 2024 offers all the essential features in one comprehensive suite."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Stable and Secure Long-Term Support"
        points={[
          {
            point:
              "Create professional documents with advanced editing and formatting tools.",
          },
          {
            point:
              "Analyze and visualize data with powerful formulas, charts, and pivot tables.",
          },
          {
            point:
              "Design impactful presentations with dynamic templates and seamless integration.",
          },
          {
            point:
              "Communicate and collaborate effectively through email, calendar management, and real-time teamwork.",
          },
        ]}
      />
      <RightLeft
        title="Effortless Collaboration with Cloud Integration"
        image="/images/microsoft/rightleft.png"
        alt="Empowering Innovation with Microsoft Azure"
        des="With Office 2024's cloud-based platform, all your files and apps are readily available, ensuring you can work from any location with ease. Whether at home, in the office, or on the go, collaboration is just a click away."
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
