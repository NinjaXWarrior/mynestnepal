"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import Image from "next/image";

function HowToMigrate() {
  const steps = [
    {
      number: "01",
      image: "/images/migrate/contact.svg",
      alt: "Contact us",
      title: "Contact us",
      description:
        "Reach out to our team to discuss your website migration needs. We'll provide personalized guidance and assistance to help you get started.",
    },
    {
      number: "02",
      image: "/images/migrate/planning.svg",
      alt: "Migration Planning",
      title: "Migration Planning",
      description:
        "Our experts will work with you to develop a customized migration plan tailored to your website's requirements, ensuring a seamless transition with minimal disruption.",
    },
    {
      number: "03",
      image: "/images/migrate/process.svg",
      alt: "Migration Process",
      title: "Migration Process",
      description:
        "Sit back and relax as we handle the migration process for you. Our team will take care of transferring your website's files, databases, and settings to our platform, ensuring everything is set up correctly.",
    },
    {
      number: "04",
      image: "/images/migrate/check.svg",
      alt: "Post-Migration Support",
      title: "Post-Migration Support",
      description:
        "Once the migration is complete, our support team will be on hand to assist with any questions or issues you may encounter. We're here to ensure your website remains up and running smoothly on our platform.",
    },
  ];

  return (
    <div className="">
      <div className="bg-gradient-to-r from-[#1F43ED] to-[#4465FD]  pb-8 ">
        <h1 className={" text-white text-center p-8 text-[40px] font-[700] leading-[49px] "+ montserratfont}>
          How to Migrate to Nest Nepal ?
        </h1>
        <div className="grid grid-cols-1 lg:grid-cols-4 md:grid-cols-2 sm:grid-col-1 justify-center container max-w-screen-xl mx-auto px-4 ">
          {steps.map((step, index) => (
            <div className="px-3" key={index}>
              <h1 className="text-center text-[70px] font-[700] leading-[139px]  text-[#F2F2F2] ">{step.number}</h1>
            
              <div className="flex  items-center justify-center">
                <Image src={step.image} alt={step.alt} height={48} width={48} />
              </div>
              <h1 className={" text-center p-2 text-xl text-white font-[500] leading-[50px] "+ dmsansfont}>{step.title}</h1>
              <p className={"text-base font-[300] leading-5 text-[#D6D6D6] text-center "+ dmsansfont}>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default HowToMigrate;