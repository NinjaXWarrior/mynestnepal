import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="mt-8">
      <div className="my-16">
        {/* <div className=" flex justify-center">
          <h2
            className={
              "px-3 py-1 text-[#1818B3] border border-[#1818B3]  text-sm " +
              poppinsfont
            }
          >
            Navigating The Perks
          </h2>
        </div> */}
{/* 
        <h1
          className={
            "font-montserrat font-bold text-4xl py-4 text-center  " +
            montserratfont
          }
        >
          <span className="text-[#1818B3]">Adobe</span> Product with Nest Nepal
        </h1> */}
        {/* <p
          className={
            "font-poppins text-sm text-center text-[#393939] max-w-[905px] mx-auto tracking-wider " +
            poppinsfont
          }
        >
          Simplify your workflow: Connect Adobe with Nest Nepal’s services to
          make teamwork smoother and boost productivity.
        </p> */}
      </div>
      <LeftRight
        title="Comprehensive Suite of Productivity Applications"
        image="/images/microsoft/leftright.svg"
        alt="Optimized Hosting"
        des="Microsoft Office 365 offers a suite of powerful applications designed for every professional need, including Word, Excel, PowerPoint, Outlook, and OneNote. These tools make work flow seamlessly, allowing you to create, edit, and collaborate on documents, spreadsheets, presentations, and emails."
        buttonName="Get Started"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "Access essential tools for writing, data analysis, and presentations.",
          },
          {
            point:
              " Work together in real-time with your team on shared documents and projects.",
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
        image="/images/microsoft/rightleft.svg"
        alt="Empowering Innovation with Microsoft Azure"
        des="Office 365 offers plans that allow you to adjust your subscription to best fit your organization's needs. Whether it's a small business or a large enterprise, you can easily modify your plan as your team grows, ensuring you always have the right tools for your business."
        buttonName="Get Started"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "Select from a variety of plans to suit your team's size and needs.",
          },
          {
            point:
              "Easily add or remove users as your business evolves.",
          },
          {
            point:
              " Enjoy cost-effective solutions for teams of all sizes.  ",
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
