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
        title="Scalable and Optimized Node.js Hosting Solutions "
        image="/images/nodejs/leftright.svg"
        alt="Optimized Hosting"
        des="Our Node.js hosting provides pre-configured environments, Git support, and virtual environments for effortless development. Powered by NVMe SSDs, it ensures fast performance and scalable growth to meet the evolving needs of your applications."
        buttonName="See Plans & Pricing"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "Pre-configured Node.js environments, with support for Git, SSH, and virtual environments.",
          },
          {
            point:
              " Enjoy seamless development with support for JavaScript frameworks.",
          },
          {
            point:
              "Powered by NVMe SSDs, ensuring your apps run at top speed.",
          },
          {
            point: 
            "Scale resources effortlessly to keep performance smooth.",
          },
        ]}
      />
      <RightLeft
        title="Reliable Node.js Hosting for Enhanced Security"
        image="/images/nodejs/rightleft.svg"
        alt="Empowering Innovation with Microsoft Azure"
        des="With automatic SSL, real-time backups, and continuous monitoring, your environment remains secure at all times. You can easily customize it to your needs, with expert support available to address any Node.js challenges that may arise."
        buttonName="See Plans & Pricing"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "Automatic SSL, real-time backups, and continuous monitoring for security.",
          },
          {
            point:
              "Full environment customization to install needed libraries and tools",
          },
          {
            point:
              "24/7 expert support for Node.js setup and troubleshooting. ",
          },
          {
            point: "Reliable infrastructure ensuring fast performance and high uptime.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
