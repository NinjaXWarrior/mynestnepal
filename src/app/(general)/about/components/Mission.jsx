import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import Image from "next/image";
import React from "react";

const Mission = () => {
  return (
    <div className="container my-12" id="mission">
      <div className="flex flex-col w-full gap-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="flex flex-col items-start justify-center">
            <p
              className={
                " font-[700] text-[50px] leading-[61.4px] text-[#333333] " +
                montserratfont
              }
            >
              Mission{" "}
            </p>

            <p
              className={
                "font-[400] text-lg leading-7 text-[#393939] pt-6 max-w-[575px] " +
                dmsansfont
              }
            >
              At Nest Nepal, our mission is to empower individuals and
              businesses with reliable, secure, and innovative hosting
              solutions. We believe in harnessing the power of technology to
              simplify the online journey for our clients .By offering
              cutting-edge services and unparalleled support, we strive to
              exceed expectations and ensure a seamless hosting experience for
              every customer.
            </p>
            <p
              className={
                " font-[400] text-lg leading-7 text-[#393939] pt-4 max-w-[574px] " +
                dmsansfont
              }
            >
              Our commitment to excellence drives us to continuously improve and
              innovate, ensuring that we remain at the forefront of the
              industry.
            </p>
          </div>
          <div className="hidden lg:flex items-center justify-end">
            <Image
              height={2000}
              width={2000}
              src="/images/about/mission.png"
              alt=""
            />
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="hidden lg:flex items-center justify-start">
            <Image
              height={2000}
              width={2000}
              src="/images/about/missionleft.png"
              alt=""
            />
          </div>
          <div className="">
            <p
              className={
                " font-[700] text-[50px] leading-[61.4px] lg:pt-[82px] text-[#333333] " +
                montserratfont
              }
            >
              Vision{" "}
            </p>
            <p
              className={
                "font-[400] text-lg leading-7 text-[#393939] pt-6 max-w-[600px] " +
                dmsansfont
              }
            >
              At Nest Nepal, our vision is to be the foremost provider of web
              hosting solutions, recognized not only for our technical expertise
              but also for our unwavering commitment to customer satisfaction.
              We envision a digital landscape where every individual and
              business has the resources they need to succeed online, and we are
              dedicated to playing a pivotal role in making that vision a
              reality.
            </p>
            <p
              className={
                " font-[400] text-lg leading-7 text-[#393939] pt-4 max-w-[550px] " +
                dmsansfont
              }
            >
              We aspire to be more than just a service provider; we aim to be a
              catalyst for growth and innovation in the online world.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="flex flex-col items-start justify-center">
            <p
              className={
                " font-[700] text-[50px] leading-[61.4px] lg:pt-[82px] text-[#333333] " +
                montserratfont
              }
            >
              Objectives
            </p>

            <p
              className={
                "font-[400] text-lg leading-7 text-[#393939] pt-6 max-w-[580px] " +
                dmsansfont
              }
            >
              At Nest Nepal, we're more than just a hosting company. We are your
              partners in navigating the complexities of the digital world. Our
              objective is to provide a secure, dependable, and innovative
              platform where your digital presence can flourish.
            </p>
            <p
              className={
                "font-[400] text-lg leading-7 text-[#393939] pt-4 max-w-[600px] " +
                dmsansfont
              }
            >
              Let us help you build your digital nest with Nest Nepal—where your
              online success begins.
            </p>
          </div>
          <div className="hidden lg:flex items-center justify-end">
            <Image
              height={2000}
              width={2000}
              src="/images/about/objectives.png"
              alt=""
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Mission;
