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
        title="Boost Development Productivity with Visual Studio"
        image="/images/cloud-hosting/visualstudio/leftright.svg"
        alt="Optimized Hosting"
        des="Visual Studio makes coding faster and easier with features like code completion, version control, and debugging tools. At Nest Nepal, we’re here to help you unlock its full potential and build apps that perform at their best."
        buttonName="Get Started"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "Write code faster with intelligent suggestions and auto-completion.",
          },
          {
            point:
              "Simplify collaboration with built-in Git version control tools.",
          },
          {
            point:
              "Debug and troubleshoot efficiently using advanced debugging features.",
          },
          {
            point: 
            "Build cross-platform applications with ease and flexibility.",
          },
        ]}
      />
      <RightLeft
        title="Unlock Development Potential with Visual Studio"
        image="/images/cloud-hosting/visualstudio/rightleft.svg"
        alt="Empowering Innovation with Microsoft Azure"
        des="Visual Studio provides tools to manage and optimize apps effectively. With real-time insights, seamless integrations, and an intuitive interface, it helps teams develop high-quality apps faster. Every process is streamlined for speed and quality."
        buttonName="Get Started"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "Manage your entire codebase with integrated version control.",
          },
          {
            point:
              "Collaborate seamlessly with your team using real-time updates.",
          },
          {
            point:
              "Customize your development workspace with a wide range of extensions.",
          },
          {
            point: "Optimize application performance with insightful real-time metrics.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
