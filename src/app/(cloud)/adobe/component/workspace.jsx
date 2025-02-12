import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12">
      {/* <div className="my-16">
        <div className=" flex justify-center">
          <h2
            className={
              "px-3 py-1 text-[#1818B3] border border-[#1818B3]  text-sm " +
              poppinsfont
            }
          >
            Navigating The Perks
          </h2>
        </div>

        <h1
          className={
            "font-montserrat font-bold text-4xl py-4 text-center  " +
            montserratfont
          }
        >
          <span className="text-[#1818B3]">Adobe</span> Product with Nest Nepal
        </h1>
        <p
          className={
            "font-poppins text-sm text-center text-[#393939] max-w-[905px] mx-auto tracking-wider " +
            poppinsfont
          }
        >
          Simplify your workflow: Connect Adobe with Nest Nepal’s services to
          make teamwork smoother and boost productivity.
        </p>
      </div> */}
      <LeftRight
        title="Unleash Your Creativity with the Power of Adobe"
        image="/images/cloud-hosting/adobeplan/leftright.svg"
        alt="Optimized Hosting"
        des="At Nest Nepal, accessing major creative tools—whether individually or as a team—has never been easier, thanks to Adobe's powerful suite of creative software. Adobe Creative Cloud empowers you to create everything from attention-grabbing visuals to professional-grade video edits."
        buttonName="Get Started"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "Access world-class apps like Photoshop, Illustrator, and Premiere Pro.",
          },
          {
            point:
              " Simplify subscription management for teams and businesses.",
          },
          {
            point:
              "Stay ahead with regular updates and the latest features from Adobe.",
          },
          {
            point: "Get expert support to unlock your full creative potential.",
          },
        ]}
      />
      <RightLeft
        title="Enhance Productivity with Adobe’s Cutting-Edge Solutions"
        image="/images/cloud-hosting/adobeplan/rightleft.svg"
        alt="Empowering Innovation with Microsoft Azure"
        des="Productivity and collaboration are key to success in the creative industry. That’s why Nest Nepal has partnered with Adobe to enhance workflows and drive innovation in design. Whether you’re working solo or with a team, Adobe’s advanced features and our support help you achieve your creative goals effortlessly."
        buttonName="Get Started"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "Collaborate in real-time with shared libraries and project folders.",
          },
          {
            point:
              "Boost productivity using templates, presets, and automation features.",
          },
          {
            point:
              "Access your projects seamlessly across devices, anytime, anywhere. ",
          },
          {
            point: "Rely on expert support tailored to your creative needs.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
