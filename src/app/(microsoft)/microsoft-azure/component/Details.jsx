import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

function Details() {
  return (
    <div className="container mt-8">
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
      <div className="grid grid-cols-1 md:grid-cols-2  items-center mb-12 ">
        <div className=" ml-2 md:ml-10 container">
          <p className={" font-medium text-xl text-[#1818B3]  " + poppinsfont}>
            Optimized Hosting
          </p>
          <h1
            className={
              "text-4xl  font-poppins tracking-wider pb-8 max-w-xl font-[700] py-2 " +
              poppinsfont
            }
          >
            Simplified cloud solutions with Microsoft Azure
          </h1>
          <p
            className={
              "max-w-xl font-dmsans text-sm tracking-wider py-4  text-[#393939] " +
              dmsansfont
            }
          >
            Modernize your operations with the advanced cloud solutions offered
            by Microsoft Azure. Harness the power of cutting-edge technologies
            to achieve unmatched efficiency, scalability, and reliability.
          </p>
          <ul
            className={
              "list-disc text-sm ml-4 md:ml-4 font-poppins grid gap-y-4  max-w-xl " +
              dmsansfont
            }
          >
            <li>Effortless deployment and management of applications.</li>
            <li>
              Advanced AI and machine learning tools for more intelligent
              business insights
            </li>
            <li>
              Storage and computational resources that can easily grow with your
              business.
            </li>
            <li>
              Reliable hybrid cloud solutions for businesses, backed by Nest
              Nepal.
            </li>
          </ul>
          <div className="mt-4">
            <button
              className={
                "border-2 border-black px-16 py-2  font-semibold hover:bg-black hover:text-white duration-300 ease-in-out transition-all " +
                dmsansfont
              }
            >
              Get Started
            </button>
          </div>
        </div>
        <div className="hidden lg:flex">
          <Image
            width={697.95}
            height={580.14}
            src="/images/cloud-hosting/azure/azure.svg"
            alt=""
          />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 items-center ">
        <div className="rounded-3lg hidden lg:flex">
          <Image
            width={697.95}
            height={580.14}
            src="/images/cloud-hosting/azure/msazure.svg"
            alt=""
          />
        </div>
        <div className="ml-10 font-dmsans">
          <p className={"font-medium text-xl text-[#1818B3] " + poppinsfont}>
            Optimized Hosting
          </p>
          <h1 className="text-4xl  font-poppins py-2 pb-3 font-[700] max-w-[500px]">
            Empowering Innovation with Microsoft Azure
          </h1>
          <p className="text-sm font-dmsans font-light max-w-xl text-[#393939]">
            Transform your business strategy with the comprehensive services of
            Microsoft Azure, designed to empower innovation across industries
            and drive success. Provides solutions ranging from cloud computing
            to AI capabilities in every domain.
          </p>
          <ul className="list-disc py-8 text-sm ml-4 font-poppins grid gap-y-4 max-w-xl ">
            <li>
              Highly secure infrastructure aligned with global compliance
              standards.
            </li>
            <li>
              Flexible pay-as-you-go pricing for efficient cost management.
            </li>
            <li>
              Extensive global reach with data centers across multiple regions.
            </li>
            <li>
              Seamless implementation and expert local support through Nest
              Nepal.
            </li>
          </ul>
          <div className="mt-4">
            <button
              className={
                "border-2 border-black px-16 py-2 ml-1 font-semibold hover:bg-black hover:text-white duration-300 ease-in-out transition-all " +
                dmsansfont
              }
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Details;
