import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import React from "react";

const OurTeam = () => {
  const people = [
    {
      name: "Kushal Kafle",
      role: "C.E.O",
      imgSrc: "/images/team/kushal-kafle.jpeg",
    },
    {
      name: "Subash Kandel",
      role: "C.O.O",
      imgSrc: "/images/team/subash-kandel.jpg",
    },
    {
      name: "Nimesh Pokhrel",
      role: "C.T.O",
      imgSrc: "/images/team/nimesh-pokhrel.png",
    },
    {
      name: "Eliza Chaudhary",
      role: "HR & Finance",
      imgSrc: "/images/team/eliza.jpg",
    },
    {
      name: "Subash Neupane",
      role: "Tech Support",
      imgSrc: "/images/team/subash.jpeg",
    },
    {
      name: "Himanshu Mahato",
      role: "Server Admin",
      imgSrc: "/images/team/himanshu.jpg",
    },
    {
      name: "Rohan KC",
      role: "Server Admin",
      imgSrc: "/images/team/rohan.jpg",
    },
    {
      name: "Jayesh Rawal",
      role: "Graphics Designer",
      imgSrc: "/images/team/jayash.png",
    },
    {
      name: "Ayush Raj Shrestha",
      role: "UI/UX Designer",
      imgSrc: "/images/about/aayush.svg",
    },
    {
      name: "Somita Rokaha",
      role: "Customer Support",
      imgSrc: "/images/team/somita.jpg",
    },
    {
      name: "Sanisha",
      role: "Customer Support",
      imgSrc: "/images/team/sanisha.jpg",
    },
    {
      name: "Sashipa G.C",
      role: "Business Development",
      imgSrc: "/images/team/sashipa.jpg",
    },
    {
      name: "Nishant Bohora",
      role: "Business Development",
      imgSrc: "/images/team/nishant.jpg",
    },
  ];

  return (
    <div className="container  py-12">
      <div className="text-center pb-10 ">
        <h2
          className={
            " font-bold text-4xl md:text-6xl leading-tight tracking-wider " +
            montserratfont
          }
        >
          Meet Our Team
        </h2>
        <p
          className={
            "text-base md:text-lg leading-6 tracking-wide py-2 text-[#393939] " +
            dmsansfont
          }
        >
          Get to know the faces behind the services and discover the expertise
          that drives our company forward.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mx-auto">
        {people.map((person, index) => (
          <div
            key={index}
            className="flex flex-col justify-end relative text-center shadow-lg rounded-lg overflow-hidden border-4 border-[#2145ED] bg-[#2145ED] h-[350px] transition-all duration-300 hover:translate-y-[-5px] ease-in-out"
          >
            <Image
              src={person.imgSrc}
              alt={person.name}
              layout="fill"
              objectFit="cover"
              className="absolute inset-0 "
            />
            <div className="absolute bottom-[70px] right-0 z-[1]">
              <Image
                src="/images/about/curve.svg"
                height={43.52}
                width={30}
                alt="image curve"
              />
            </div>

            <div
              className={
                "bg-[#2145ED] py-3 rounded-tl-[30px] relative z-[1] " +
                dmsansfont
              }
            >
              <p className="font-semibold text-lg text-white">{person.name}</p>
              <p className="text-sm text-gray-200">{person.role}</p>
            </div>
          </div>
        ))}
      </div>

      {/* <div
        className={
          "flex flex-col justify-center items-center py-10 " + poppinsfont
        }
      >
        <p className=" text-lg text-center text-[#707070] py-4">
          If You Think You're a Fit, Apply Now! We're Eager to Hear from You.
        </p>
        <button className=" font-[500] text-base text-white bg-gradient-to-l from-[#4868FF] to-[#2044ED] hover:scale-[1.03] px-14 py-3 rounded-lg  transition-all duration-300 ease-in-out">
          Join Us
        </button>
      </div> */}
    </div>
  );
};

export default OurTeam;
