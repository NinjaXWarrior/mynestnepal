import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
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
      name: "Deepika Tuladhar",
      role: "Human Resource",
      imgSrc: "/images/team/deepika.jpg",
    },
    {
      name: "Eliza Chaudhary",
      role: "Finance",
      imgSrc: "/images/team/elizac.jpg",
    },
    {
      name: "Jayesh Rawal",
      role: "Graphics Designer",
      imgSrc: "/images/team/jayeshr.jpg",
    },
    {
      name: "Ayush Raj Shrestha",
      role: "UI/UX Designer",
      imgSrc: "/images/team/ayushrs.jpg",
    },
    {
      name: "Abhishek Shrestha",
      role: "UI / UX Intern",
      imgSrc: "/images/team/abhishek.jpg",
    },
    {
      name: "Nishant Neupane",
      role: "Software Developer",
      imgSrc: "/images/team/nishantn.jpg",
    },
    {
      name: "Suraj Pandit",
      role: "Software Developer",
      imgSrc: "/images/team/surajp.jpg",
    },
    {
      name: "Praptee Paudyal",
      role: "Frontend Intern",
      imgSrc: "/images/team/Praptee-paudyal.png",
    },
    {
      name: "Sonam Lama",
      role: "SEO Executive",
      imgSrc: "/images/team/sonam.jpg",
    },
    {
      name: "Biplab",
      role: "Content Writer Intern",
      imgSrc: "/images/team/biplav.jpg",
    },
    // {
    //   name: "Saksham Kafle",
    //   role: "Backend Intern",
    //   imgSrc: "/images/team/saksham-kafle.jpg",
    // },
    {
      name: "Subash Neupane",
      role: "DevOps & Server Admin",
      imgSrc: "/images/team/subash.jpeg",
    },
    // {
    //   name: "Himanshu Mahato",
    //   role: "Server Admin",
    //   imgSrc: "/images/team/himanshu.jpg",
    // },
    {
      name: "Rohan KC",
      role: "Server Admin",
      imgSrc: "/images/team/rohan.jpeg",
    },
    {
      name: "Arju Bhatta",
      role: "Server Admin Intern",
      imgSrc: "/images/team/arju-bhatta.jpg",
    },
    // {
    //   name: "Ananta",
    //   role: "Server Admin",
    //   imgSrc: "/images/team/ananta.jpeg",
    // },
    {
      name: "Bhargav",
      role: "Product Manager",
      imgSrc: "/images/team/bhargav.jpg",
    },
    {
      name: "Dipesh",
      role: "Sales Lead",
      imgSrc: "/images/team/dipesh.jpg",
    },
    // {
    //   name: "Prasiddha Bogati",
    //   role: "Business Development Officer",
    //   imgSrc: "/images/team/prasiddha.jpg",
    // },
    {
      name: "Aryan Pal",
      role: "Business Development Officer",
      imgSrc: "/images/team/aryan.jpg",
    },
    {
      name: "Reema Shrestha",
      role: "Business Development Officer",
      imgSrc: "/images/team/reema-shrestha.jpeg",
    },
    {
      name: "Sadikshya",
      role: "Business Development Officer",
      imgSrc: "/images/team/sadikshya.jpg",
    },
    {
      name: "Sashipa G.C",
      role: "Business Development Officer",
      imgSrc: "/images/team/sashipagc.jpg",
    },
    {
      name: "Nishant Bohora",
      role: "Business Development Officer",
      imgSrc: "/images/team/nishant.jpg",
    },
    {
      name: "Somita Rokha",
      role: "Customer Support",
      imgSrc: "/images/team/somita-rokkha.jpeg",
    },
    {
      name: "Sanisha",
      role: "Customer Support",
      imgSrc: "/images/team/sanisha-sapkota.jpeg",
    },
    // {
    //   name: "Sahaj Maharjan",
    //   role: "Product Manager Intern",
    //   imgSrc: "/images/team/sahajm.jpeg",
    // },
    {
      name: "Bigyan",
      role: "Logistics",
      imgSrc: "/images/team/bigyan.jpeg",
    },
  ];

  return (
    <div className="container py-12">
      <div className="text-center pb-10 ">
        <h2
          className={
            "font-[700] sm:font-bold text-[22px] sm:text-4xl md:text-6xl leading-[44px] md:leading-tight tracking-wider " +
            montserratfont
          }
        >
          Meet Our Team
        </h2>
        <h3
          className={
            "text-sm sm:text-base md:text-lg leading-6 tracking-wide py-2 text-[#393939] " +
            dmsansfont
          }
        >
          Get to know the faces behind the services and discover the expertise
          that drives our company forward.
        </h3>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mx-auto">
        {people.map((person, index) => (
          <div
            key={index}
            className="flex flex-col justify-end relative text-center shadow-lg rounded-xl overflow-hidden h-[250px] lg:h-[350px] transition-all duration-300 hover:translate-y-[-5px] ease-in-out group"
          >
            <Image
              src={person.imgSrc}
              alt={person.name}
              layout="fill"
              objectFit="cover"
              className="absolute inset-0 "
            />
            <div className="bg-gradient-to-t from-[rgba(0,0,0,0.9)] to-transparent h-[250px] lg:h-[350px] w-full relative z-[1] flex items-end justify-center group-hover:opacity-0 transition-all ease-in-out duration-300">
              <div className="flex items-center text-white py-4 font-semibold text-[16px]">
                {person.role}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurTeam;
