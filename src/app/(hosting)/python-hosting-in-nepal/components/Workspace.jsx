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
        title="Fast, Scalable, and Developer-Focused Python Hosting"
        image="/images/web-hosting/leftright.svg"
        alt="Optimized Hosting"
        des="Our Python hosting is designed for ease of use, high performance, and scalability, perfect for frameworks like Django, Flask, and FastAPI. With NVMe SSDs,  applications run faster and scale effortlessly to meet growing demands."
        buttonName="See Plans & Pricing"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "Pre-configured environments for Django, Flask,FastAPI and virtual environments.",
          },
          {
            point:
              " Compatible with TensorFlow and PyTorch  for advanced workflows.",
          },
          {
            point:
              "NVMe SSD-powered servers for up to 7x faster app performance.",
          },
          {
            point: 
            "Easily scale your resources as your projects grow, with no downtime.",
          },
        ]}
      />
      <RightLeft
        title="Secure and Robust Python Hosting Solutions"
        image="/images/web-hosting/rightleft.svg"
        alt="Empowering Innovation with Microsoft Azure"
        des="Enjoy secure Python hosting with free SSL, regular backups, and real-time monitoring. Gain full control over your project configuration and library updates, with 24/7 support for smooth, secure operations."
        buttonName="See Plans & Pricing"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "Automatic SSL, regular backups, and real-time monitoring to secure your applications.",
          },
          {
            point:
              "Full control to configure and install necessary libraries and tools.",
          },
          {
            point:
              "24/7 support for setup, troubleshooting, and Python-specific questions. ",
          },
          {
            point: "High-quality infrastructure with fast load times and consistent performance.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
