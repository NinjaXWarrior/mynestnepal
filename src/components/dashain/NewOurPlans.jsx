"use client";
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import Link from "next/link";
import Button from "../reusables/Button";

const NewOurPlans = () => {
  const plans = [
    {
      bgImage: "/images/optimized/home/background1.png",
      icon: "/images/optimized/home/plan1.png",
      title: "Reseller Solutions",
      description:
        "Launch your brand with customizable white-labeled reseller hosting packages.",
      buttonColor: "text-[#F58B37] border-[#F68C38]",
      hover: "hover:bg-[#F68C38]",
      anchor: "reseller-hosting/#plans",
    },
    {
      bgImage: "/images/optimized/home/background2.png",
      icon: "/images/optimized/home/plan2.png",
      title: "Cloud Solutions",
      description:
        "Empower your business with advanced cloud solutions suited to your needs.",
      buttonColor: "text-[#41B723] border-[#41B723]",
      hover: "hover:bg-[#41B723]",
      dropdown: [
        { name: "Google Workspace", href: "/g-suite" },
        { name: "Zoho", href: "/zoho" },
        { name: "Microsoft Office 365", href: "/microsoft-office-365" },
      ],
    },
    {
      bgImage: "/images/optimized/home/background3.png",
      icon: "/images/optimized/home/plan3.png",
      title: "Web Hosting",
      description:
        "Get robust and affordable web hosting services to run your business seamlessly.",
      buttonColor: "text-[#F6BA3A] border-[#F6BA3A] ",
      hover: "hover:bg-[#F6BA3A]",
      anchor: "web-hosting/#plans",
    },
    {
      bgImage: "/images/optimized/home/background4.png",
      icon: "/images/optimized/home/plan4.png",
      title: "Cloud Hosting",
      description:
        "Power your business with reliable domain registration & cloud hosting.",
      buttonColor: "text-[#529CFC] border-[#529CFC]",
      hover: "hover:bg-[#529CFC]",
      anchor: "cloud-hosting/#plans",
    },
    {
      bgImage: "/images/optimized/home/background5.png",
      icon: "/images/optimized/home/plan5.png",
      title: "VPS Hosting",
      description:
        "Achieve superior performance with our dedicated VPS hosting plans.",
      buttonColor: "text-[#D946EF] border-[#D946EF]",
      hover: "hover:bg-[#D946EF]",
      anchor: "nepal-based-vps-hosting/#plans",
    },
    {
      bgImage: "/images/optimized/home/background6.png",
      icon: "/images/optimized/home/plan6.png",
      title: "WordPress Hosting",
      description:
        "Optimize your WordPress website with fast and secure hosting services.",
      buttonColor: "text-[#475CD8] border-[#475CD8] ",
      hover: "hover:bg-[#475CD8]",
      anchor: "wordpress-hosting-in-nepal/#plans",
    },
  ];

  return (
    <div className="relative" id="bestplans">
      <div className="absolute left-56 -top-8 hidden lg:block -z-10 ">
        <Image
          src="/images/optimized/dashain/smallkite.png"
          width={70}
          height={133}
          alt=""
        />
      </div>
      <div className="absolute left-0 top-10 hidden lg:block z-0 ">
        <Image
          src="/images/optimized/dashain/bigkite.png"
          width={205}
          height={133}
          alt=""
        />
      </div>
      <div className="absolute left-0 -top-10 lg:hidden block z-0 ">
        <Image
          src="/images/optimized/dashain/cracker.png"
          width={105}
          height={133}
          alt=""
        />
      </div>
      <div className="absolute right-0 -top-10 lg:hidden block z-0 ">
        <Image
          src="/images/optimized/dashain/cracker.png"
          width={105}
          height={133}
          alt=""
        />
      </div>
      <div className="absolute right-40 -top-20 lg:hidden block z-0 ">
        <Image
          src="/images/optimized/dashain/cracker.png"
          width={105}
          height={133}
          alt=""
        />
      </div>
      <div className="container py-12 mt-20">
        <div
          className={
            "font-[700] text-[22px] md:text-4xl lg:text-[40px] sm:leading-[44px] lg:leading-[50.4px] text-[#242424] text-center pb-12 " +
            montserratfont
          }
        >
          <h2>
            Nest Nepal:{" "}
            <span className="text-[#2267ee]">Best Web Hosting </span>
            in Nepal to Ever Exist
          </h2>
          <h3
            className={
              "font-[400] text-base lg:text-xl text-center leading-[22px] text-[#393939] pt-3 md:pt-5 " +
              dmsansfont
            }
          >
            Get fast, secure, and affordable solutions to launch & grow your
            business digitally.
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-[0px_4px_21px_2px_#00000014] transition-all duration-300 ease-in-out flex flex-col h-full"
            >
              <div className="relative h-[250px] w-full">
                <Image
                  src={plan.bgImage}
                  alt={plan.title}
                  layout="fill"
                  objectFit="cover"
                  className="object-cover"
                />
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <Image
                    width={100}
                    height={100}
                    src={plan.icon}
                    alt={plan.title}
                  />
                </div>
              </div>

              <div className="p-6 text-center flex flex-col justify-end items-center flex-grow">
                <h3
                  className={
                    "font-[600] text-lg sm:text-xl leading-[130%] " +
                    poppinsfont
                  }
                >
                  {plan.title}
                </h3>
                <p
                  className={
                    "font-[300] text-sm sm:text-base sm:leading-[130%] text-[#393939] pt-2 pb-5 max-w-sm " +
                    dmsansfont
                  }
                >
                  {plan.description}
                </p>
                {plan.dropdown ? (
                  <div className="relative group">
                    {/* <button
                    className={
                      `px-6 py-2.5 text-[14.5px] border-[1px] rounded-md font-[600] ${plan.buttonColor} ${plan.hover} hover:text-white transition-all ease-in-out duration-300 overflow-visible ` +
                      poppinsfont
                    }
                  >
                    Check Plans
                  </button> */}
                    <Button
                      className={`${plan.buttonColor} ${plan.hover} border-[1px] overflow-visible hover:text-white`}
                    >
                      Check Plans
                    </Button>
                    <div
                      className={
                        "absolute hidden group-hover:flex flex-col bg-white rounded-xl shadow-2xl left-1/2 -translate-x-1/2 min-w-[220px] z-[100] p-2 " +
                        poppinsfont
                      }
                    >
                      {plan.dropdown.map((item, idx) => (
                        // <Link
                        //   key={idx}
                        //   href={item.href}
                        //   aria-label={`Navigate to ${item.name}`}
                        //   className="px-5 py-3 text-sm font-medium text-[#2D2D2D] text-left hover:bg-[#41B723] hover:text-white hover:rounded-md "
                        // >
                        //   {item.name}
                        // </Link>
                        <Button
                          key={idx}
                          href={item.href}
                          aria-label={`Navigate to ${item.name}`}
                          className="text-[#2D2D2D] !text-left hover:bg-[#41B723] hover:text-white hover:rounded-md"
                        >
                          {item.name}
                        </Button>
                      ))}
                    </div>
                  </div>
                ) : (
                  // <Link
                  //   href={`/${plan.anchor}`}
                  //   role="button"
                  //   aria-label={`Check plans for ${plan.name || "this service"}`}
                  //   className={
                  //     `px-6 py-2.5 text-[14.5px] border-[1px] rounded-md font-[600] ${plan.buttonColor} ${plan.hover} hover:text-white transition-all ease-in-out duration-300 ` +
                  //     poppinsfont
                  //   }
                  // >
                  //   Check Plans
                  // </Link>
                  <Button
                    aria-label={`Check plans for ${
                      plan.name || "this service"
                    }`}
                    role="button"
                    href={`/${plan.anchor}`}
                    className={`${plan.buttonColor} ${plan.hover} hover:text-white border-[1px]`}
                  >
                    Check Plans
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NewOurPlans;
