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
        title="Cloud hosting that’s scalable and reliable"
        image="/images/cloud-hosting/leftright.svg"
        alt="Optimized Hosting"
        des="Experience scalable cloud hosting with high performance and reliability. Handle traffic spikes seamlessly with automatic resource scaling. Stay protected with advanced encryption, daily backups, and robust security."
        buttonName="See Plans & Pricing"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "Scale your website flexibly with any of the cloud hosting plans.",
          },
          {
            point:
              "High availability, coupled with automatic resource scaling during traffic spikes.",
          },
          {
            point:
              "Your data is secured with in-flight encryption, security features, and daily backups.",
          },
          {
            point: 
            "One-Click Installations for Cloud Applications",
          },
        ]}
      />
      <RightLeft
        title="High-Performance Cloud Hosting for Your Website"
        image="/images/cloud-hosting/rightleft.svg"
        alt="Empowering Innovation with Microsoft Azure"
        des="Supercharge your website via Next-Gen Cloud Infrastructure. Our  powerful servers ensure  minimum latency, support for high-traffic, and flexibility under any environment to grow with requirements."
        buttonName="See Plans & Pricing"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "Maximize your website speed and responsiveness through cloud infrastructure.",
          },
          {
            point:
              "Powerful cloud server with blazingly fast speed  and  minimal latency.",
          },
          {
            point:
              "Capacity for high-traffic, resource-intensive applications to operate smoothly.",
          },
          {
            point: "Flexible hosting environment that will grow with your requirements.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
