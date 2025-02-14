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
        title="Seamless Collaboration with Zoho Meetings"
        image="/images/zoho/leftright.svg"
        alt="Optimized Hosting"
        des="Zoho Meetings is an ideal platform for bridging communication and collaboration gaps. It enhances efficiency by offering a rich set of tools to connect users, colleagues, clients, and teams, boosting productivity and ensuring smooth operations."
        buttonName="Get Started"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "Enjoy high-quality video and audio calling options for clear communication.",
          },
          {
            point:
              "Share your screen for better presentations and seamless team collaboration.",
          },
          {
            point:
              "Fully integrate with Zoho apps to streamline and enhance business workflows.",
          },
          {
            point: 
            "Have secure meetings with up to 100 participants effortlessly.",
          },
        ]}
      />
      <RightLeft
        title="Unleash the Power of Zoho Connect"
        image="/images/zoho/rightleft.svg"
        alt="Empowering Innovation with Microsoft Azure"
        des="Zoho Connect is a team collaboration platform that helps keep teams engaged and productive. It combines messaging, task management, and file sharing into one unified space, streamlining communication and collaboration."
        buttonName="Get Started"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "Instantly send messages to discuss quick tasks and boost team productivity.",
          },
          {
            point:
              "Organize your workspace by creating dedicated channels for teams, projects, or topics.",
          },
          {
            point:
              "Assign tasks effortlessly and track workflows directly within the platform.",
          },
          {
            point: "Share files securely and collaborate with your team in real-time.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
