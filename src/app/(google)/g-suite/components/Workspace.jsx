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
        title="Google Workspace for Smarter Collaboration"
        image="/images/gsuite/leftright.svg"
        alt="Optimized Hosting"
        des="Give your team the communication tools and seamless collaboration they need. Google Workspace covers it all, from emails to real-time documentation, to keep a team connected and productive from anywhere."
        buttonName="Get Started"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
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
        image="/images/gsuite/rightleft.svg"
        alt="Empowering Innovation with Microsoft Azure"
        des="One-stop productivity suites to manage the operations of business without any hurdle. Google Workspace keeps businesses of all sizes running efficiently and fast with secure cloud storage, easy administration, and advanced protection."
        buttonName="Get Started"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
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
            point: "Receive 24/7 expert support for uninterrupted business productivity.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
