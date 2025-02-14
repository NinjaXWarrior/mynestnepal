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
        title="Streamlined Cloud Management with Google Cloud Console"
        image="/images/gcc/leftright.svg"
        alt="Optimized Hosting"
        des="Google Cloud Console simplifies the complexities of cloud management, helping you stay productive and organized. Whether you're working on a small project or managing a large enterprise system, it offers the right tools to ensure your success."
        buttonName="Get Started"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "Get a real-time view of your cloud resources and performance metrics to run operations more efficiently.",
          },
          {
            point:
              " Save time and avoid hassle with resources that can be created, modified, and scaled up in just a few clicks.",
          },
          {
            point:
              "Stay secure with built-in security features designed to meet global industry standards.",
          },
          {
            point: 
            " Personalize your console by creating and configuring dashboards tailored to your business needs and priorities.",
          },
        ]}
      />
      <RightLeft
        title="Empower Your Data Strategy with Google Cloud Console"
        image="/images/gcc/rightleft.svg"
        alt="Empowering Innovation with Microsoft Azure"
        des="Revamp the way you manage and consume data with Google Cloud Console's rich tools. This solution will help businesses harness the potential of their data while infusing advanced AI capabilities across operational transactions to data-driven innovation."
        buttonName="Get Started"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              " Centralize lifecycle management of your data across platforms and applications to streamline operations seamlessly.",
          },
          {
            point:
              " Harness the power of pre-built or custom machine learning models to extract actionable insights and drive innovation.",
          },
          {
            point:
              " Ensure smooth data flow across various tools, systems, and platforms.  ",
          },
          {
            point: "Protect your data with best-in-class encryption, role-based access controls, and continuous security updates.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
