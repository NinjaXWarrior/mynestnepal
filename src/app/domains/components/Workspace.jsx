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
        title="Web Hosting that's Faster — and Smarter"
        image="/images/domains/leftright.svg"
        alt="Optimized Hosting"
        des="Lock your domain to ensure it’s securely registered in your name. By doing so, you protect it from unauthorized transfers and safeguard your online identity. Keeping ownership secure helps prevent potential threats like identity theft and ensures that your domain stays under your control at all times."
        buttonName="See Plans & Pricing"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "Lock your domain to prevent transfer.",
          },
          {
            point:
              "Keep updating your contact information at regular intervals",
          },
          {
            point:
              "Enable two-factor authentication for more security.",
          },
          {
            point: 
            "Monitor your domain for unauthorized changes.",
          },
        ]}
      />
      <RightLeft
        title="Establish a Strong Local Identity"
        image="/images/domains/rightleft.svg"
        alt="Empowering Innovation with Microsoft Azure"
        des="Create a lasting and memorable online presence with local domain extensions. By choosing a local extension, you can connect directly with your community, build trust, and enhance your brand’s credibility. Establishing a local identity online helps you stand out and foster stronger connections with your target audience.
"
        buttonName="See Plans & Pricing"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Build your local brand"
        points={[
          {
            point:
              "Use local domain extensions for relevance.",
          },
          {
            point:
              "Boost local SEO with regional extensions.",
          },
          {
            point:
              "Stand out with a distinct local presence. ",
          },
          {
            point: "Build trust with local audiences authentically.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
