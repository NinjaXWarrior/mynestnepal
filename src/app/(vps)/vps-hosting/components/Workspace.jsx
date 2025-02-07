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
        title="Empower Your Website with Global VPS Hosting"
        image="/images/vps/leftright.svg"
        alt="Optimized Hosting"
        des="Take your business to the next level with a hosting solution that combines blazing-fast speed, global accessibility, and unmatched scalability. Perfect for businesses aiming for peak performance."
        buttonName="See Plans & Pricing"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "Fast SSD Storage for seamless and responsive performance.",
          },
          {
            point:
              "Global Data Centers to ensure low-latency access for your customers anywhere.",
          },
          {
            point:
              "Scalable Resources to grow effortlessly with your business needs.",
          },
          {
            point: 
            "99.9% Uptime Guarantee for uninterrupted and reliable operations.",
          },
        ]}
      />
      <RightLeft
        title="Built for Success, Anywhere"
        image="/images/vps/rightleft.svg"
        alt="Empowering Innovation with Microsoft Azure"
        des="Empowering businesses with robust features, advanced security, and expert support to ensure you stay ahead of the competition, no matter where you are."
        buttonName="See Plans & Pricing"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "Advanced Security with DDoS protection, firewalls, and data backups.",
          },
          {
            point:
              "Full Root Access for total control and custom configurations.",
          },
          {
            point:
              "24/7 Expert Support available anytime to resolve issues quickly. ",
          },
          {
            point: "Flexible Configurations to adapt to your unique business needs.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
