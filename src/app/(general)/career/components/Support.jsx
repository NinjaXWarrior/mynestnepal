"use client"
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import { useState } from "react";

const Support = () => {
  const initialValues = [
    {
      title: "Work-life Balance",
      description:
        "Collaboration is the process of two or more people or organizations working together to complete a task or achieve a goal.",
      image: "/images/career/s1.png",
    },
    {
      title: "Personal Growth",
      description:
        "Transparency, as used in science, is operating in such a way that it is easy for others to see what actions are performed.",
      image: "/images/career/s2.png",
    },
    {
      title: "Meaningful Work",
      description:
        "Collaboration is the process of two or more people or organizations working together to complete a task or achieve a goal.",
      image: "/images/career/s3.png",
    },
    {
      title: "Community Engagement",
      description:
        "Trust will help us foster a positive and productive environment that delivers value to our users and customers.",
      image: "/images/career/s4.png",
    },
    {
      title: "Innovating Creatively",
      description:
        "Integrity is the practice of showing a consistent and uncompromising adherence to strong moral and ethical principles.",
      image: "/images/career/s5.png",
    },
    {
      title: "Innovating Creatively",
      description:
        "Integrity is the practice of showing a consistent and uncompromising adherence to strong moral and ethical principles.",
      image: "/images/career/s6.png",
    },
  ];

  const additionalValues = [
    {
      title: "Innovating Creatively",
      description:
        "Integrity is the practice of showing a consistent and uncompromising adherence to strong moral and ethical principles.",
      image: "/images/career/s6.png",
    },
    {
      title: "Innovating Creatively",
      description:
        "Integrity is the practice of showing a consistent and uncompromising adherence to strong moral and ethical principles.",
      image: "/images/career/s6.png",
    },
    {
      title: "Innovating Creatively",
      description:
        "Integrity is the practice of showing a consistent and uncompromising adherence to strong moral and ethical principles.",
      image: "/images/career/s6.png",
    },
  ];

  const [showMore, setShowMore] = useState(false);

  const handleClick = () => {
    setShowMore(!showMore);  
  };

 
  const values = showMore ? [...initialValues, ...additionalValues] : initialValues;

  return (
    <div className="container my-12">
      <div className="border-[1.5px] border-[#2B4EF2] bg-[#EDEDFF] rounded-3xl py-12">
        <div className="flex flex-row gap-2 text-center justify-center items-center">
          <Image
            src="/images/career/arrowleft.svg"
            height={7.89}
            width={42}
            alt="arrowleft"
          />
          <p
            className={
              "font-[600] text-xs leading-3 tracking-wider text-[#1818B3] " +
              poppinsfont
            }
          >
            Coaching Support
          </p>
          <Image
            src="/images/career/arrow.svg"
            height={7.89}
            width={42}
            alt=""
          />
        </div>
        <div className="flex justify-center items-center max-w-[250px] mx-auto py-3">
          <p
            className={
              "font-[700] text-4xl leading-[43px] text-center " + montserratfont
            }
          >
            Nest Nepal <span className="text-[#2347EF]">Values</span>
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 xl:px-32 pt-10 pb-20">
          {values.map((value, index) => (
            <div
              key={index}
              className="shadow-lg rounded-[20px] overflow-hidden grid grid-cols-10 border-[0.72px] border-[#959595]"
            >
              <div className="col-span-4 flex justify-center items-center">
                <Image
                  src={value.image}
                  alt={value.title}
                  width={200}
                  height={180}
                />
              </div>
              <div className="col-span-6 flex flex-col justify-center p-4  ">
                <h3
                  className={
                    "font-[600] text-sm leading-6 text-[#242424] " + dmsansfont
                  }
                >
                  {value.title}
                </h3>
                <p
                  className={
                    "font-[400] text-xs leading-5 text-[#959595] max-w-[144px] " +
                    dmsansfont
                  }
                >
                  {value.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="max-w-6xl mx-auto flex items-center justify-center w-full">
          <div className="flex-1 border-t border-[#959595]"></div>
          <button
            onClick={handleClick}
            className="mx-6 px-5 py-3 text-white rounded-full text-xs font-medium bg-gradient-to-r from-[#2246EE] to-[#4868FF] hover:scale-[1.03] duration-300 transition-all ease-in-out"
          >
            {showMore ? "Show Less" : "Read More"}
          </button>
          <div className="flex-1 border-t border-[#959595]"></div>
        </div>
      </div>
    </div>
  );
};

export default Support;
