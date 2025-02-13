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
        title="Seamless Virtual Communication with Zoom"
        image="/images/zoom/leftright.svg"
        alt="Optimized Hosting"
        des="Maximize your business's potential with Zoom’s easy-to-use platform for virtual meetings and webinars. Experience clear video and audio, along with smooth collaboration across your team, making every interaction more efficient and productive."
        buttonName="Get Started"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "High-definition video and audio for clear communication.",
          },
          {
            point:
              "Screen sharing and file sharing for effective collaboration.",
          },
          {
            point:
              "Secure meetings with advanced encryption for privacy.",
          },
          {
            point: 
            "Easy scheduling and seamless integration with calendars.",
          },
        ]}
      />
      <RightLeft
        title="Boost Collaboration and Productivity with Zoom"
        image="/images/zoom/rightleft.svg"
        alt="Empowering Innovation with Microsoft Azure"
        des="Facilitate your team's productivity with Zoom's intuitive services, enabling seamless collaboration. Enhance organization and connectivity within your business through effortless screen sharing, engaging chat, and smooth coordination, no matter where your team is located."
        buttonName="Get Started"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "Instant messaging and group chat for quick communication.",
          },
          {
            point:
              "Customizable virtual backgrounds for professional meetings.",
          },
          {
            point:
              "Breakout rooms for smaller team discussions and collaboration.",
          },
          {
            point: "Meeting recording for easy reference and sharing.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
