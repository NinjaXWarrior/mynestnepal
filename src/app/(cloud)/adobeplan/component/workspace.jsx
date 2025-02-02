import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";
import Image from "next/image";

function optimize() {
  return (
    <div className="mt-8">
      <div className="my-16">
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
          <span className="text-[#1818B3]">Microsoft Azure</span> Offering with
          Nest Nepal
        </h1>
        <p
          className={
            "font-poppins text-sm text-center text-[#393939] max-w-[905px] mx-auto tracking-wider " +
            poppinsfont
          }
        >
          Efficiency Boost: Seamlessly integrate Microsoft 365 with Nest Nepal's
          services to empower teams and enhance productivity with streamlined
          operations.
        </p>
      </div>
      <LeftRight
        title="Optimized Hosting"
        image="/images/cloud-hosting/azure/azure.svg"
        alt="Optimized Hosting"
        des="Modernize your operations with the advanced cloud solutions offered by Microsoft Azure. Harness the power of cutting-edge technologies to achieve unmatched efficiency, scalability, and reliability."
        buttonName="Get Started"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "<b>NVMe Solid State Drives (SSDs)</b> Benefit from up to 7x faster throughput² with NVMe SSDs, ideal for handling resource-intensive websites effortlessly.",
          },
          {
            point:
              "<b>PHP OPCache</b> Optimize performance with PHP scripts executed once and cached in memory, enabling up to 33% faster server response times.",
          },
          {
            point:
              "<b>Enhanced I/O Capabilities</b> Achieve quicker database queries and minimize website load delays with 10MB/s of I/O resources.",
          },
        ]}
      />
      <RightLeft
        title="Empowering Innovation with Microsoft Azure"
        image="/images/cloud-hosting/azure/msazure.svg"
        alt="Empowering Innovation with Microsoft Azure"
        des="Transform your business strategy with the comprehensive services of Microsoft Azure, designed to empower innovation across industries and drive success. Provides solutions ranging from cloud computing to AI capabilities in every domain."
        buttonName="Get Started"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "<b>Highly</b> secure infrastructure aligned with global compliance standards.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
