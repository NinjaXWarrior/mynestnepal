import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12">
      <LeftRight
        title="Comprehensive Suite of Productivity Applications"
        image="/images/optimized/microsoft-office/leftright1.png"
        alt="Comprehensive Suite of Productivity Applications"
        des="Microsoft Office 365 offers a suite of powerful applications designed for every professional need, including Word, Excel, PowerPoint, Outlook, and OneNote. These tools make work flow seamlessly, allowing you to create, edit, and collaborate on documents, spreadsheets, presentations, and emails."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Collaborate with Ease and Security"
        points={[
          {
            point:
              "Access essential tools for writing, data analysis, and presentations.",
          },
          {
            point:
              "Work together in real-time with your team on shared documents and projects.",
          },
          {
            point:
              "Seamlessly integrate with Teams, SharePoint, and other apps for smoother workflows.",
          },
          {
            point:
              "Stay productive by accessing your files on any device with cloud storage and syncing.",
          },
        ]}
      />
      <RightLeft
        title="Scalable Plans to Fit Businesses of All Sizes"
        image="/images/optimized/microsoft-office/rightleft1.png"
        alt="Scalable Plans to Fit Businesses of All Sizes"
        des="Office 365 offers plans that allow you to adjust your subscription to best fit your organization's needs. Whether it's a small business or a large enterprise, you can easily modify your plan as your team grows, ensuring you always have the right tools for your business."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Empower Your Team with Office 365"
        points={[
          {
            point:
              "Select from a variety of plans to suit your team's size and needs.",
          },
          {
            point: "Easily add or remove users as your business evolves.",
          },
          {
            point: "Enjoy cost-effective solutions for teams of all sizes.  ",
          },
          {
            point: " Access advanced enterprise tools as your business grows.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
