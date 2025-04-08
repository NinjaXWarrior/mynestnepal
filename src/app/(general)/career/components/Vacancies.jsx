"use client";

import { dmsansfont } from "@/components/font/dmsans";
// import { MapPinXInside } from 'lucide-react';
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { Check, MapPin, MoveRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const Vacancies = () => {
  const jobs = [
    {
      title: "Graphic Designer",
      level: "Junior",
      location: "Dhobighat, Lalitpur",
      icon: "/images/career/graphics.png",
    },
    {
      title: "Graphic Designer",
      level: "Junior",
      location: "Dhobighat, Lalitpur",
      icon: "/images/career/graphics.png",
    },
    {
      title: "Graphic Designer",
      level: "Junior",
      location: "Dhobighat, Lalitpur",
      icon: "/images/career/graphics.png",
    },
    {
      title: "Graphic Designer",
      level: "Junior",
      location: "Dhobighat, Lalitpur",
      icon: "/images/career/graphics.png",
    },
  ];
  const morejobs = [
    {
      title: "Graphic Designer",
      level: "Junior",
      location: "Dhobighat, Lalitpur",
      icon: "/images/career/graphics.png",
    },
    {
      title: "Graphic Designer",
      level: "Junior",
      location: "Dhobighat, Lalitpur",
      icon: "/images/career/graphics.png",
    },
  ];
const[viewMore, setViewMore]=useState(false);

const handleClick = () => {
    setViewMore(!viewMore);  
};

  const values = viewMore ? [...jobs, ...morejobs]: jobs;

  return (
    <div className="container lg:max-w-screen-xl mx-auto py-12">
      <div className="flex flex-col lg:flex-row justify-between">
        <div>
          <div className="flex gap-2 py-2">
            <p
              className={
                "bg-transparent font-[600] text-xs tracking-wider text-[#284CF1] " +
                poppinsfont
              }
            >
              AVAILABLE POSITIONS
            </p>
            <Image
              src="/images/career/arrow.svg"
              height={8}
              width={42}
              alt="Career Icon"
            />
          </div>
          <div>
            <div
              className={
                "font-bold text-[42.5px] leading-[51px] text-[#242424] " +
                montserratfont
              }
            >
              <span>
                Current
                <br /> Vacancies{" "}
              </span>
              <span
                className={
                  "font-[400] text-lg leading-7 text-[#707070] " + poppinsfont
                }
              >
                If You Think You're a Fit, Apply Now! We're Eager to Hear from
                You.
              </span>
            </div>
          </div>
        </div>

        <div className="flex justify-end items-end my-2">
          <button
           onClick={handleClick}
            className={
              "flex gap-2 items-center bg-gradient-to-r from-[#2448EF] to-[#4565FE] px-5 py-3 rounded-full font-[600] text-xs text-white hover:scale-[1.03] transition-all duration-300 ease-in-out " +
              poppinsfont
            }
          >
            <span className={"font-[600] text-xs leading-6 " + poppinsfont}>
            {viewMore ? " View Less" : "View More"}
            </span>{" "}
            <MoveRight strokeWidth={2} size={20} />
          </button>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {values.map((job, index) => (
          <div key={index} className="bg-white shadow-lg rounded-xl p-8 border">
            <div className="w-16 h-16">
              <Image
                src={job.icon}
                alt="Job Icon"
                className="rounded-full"
                width={60}
                height={60}
              />
            </div>
            <h3
              className={
                "bg-transparent font-[600] text-xl text-[#242424] py-4 " +
                poppinsfont
              }
            >
              {job.title}
            </h3>
            <div
              className={
                "bg-transparent font-[400] text-sm text-[#727272] flex gap-2 " +
                dmsansfont
              }
            >
              <Check strokeWidth={2} size={20} stroke="#83CD20" />
              <p>{job.level}</p>
            </div>
            <div
              className={
                "bg-transparent font-[400] text-sm text-[#727272] flex gap-2 py-1 " +
                dmsansfont
              }
            >
             
              <MapPin strokeWidth={2} size={20} stroke="#83CD20" />
              <p>{job.location}</p>
            </div>
            <button
              className={
                "mt-4 leading-6 bg-gradient-to-r text-sm from-[#2346EF] to-[#4767FF] text-white w-full py-3 rounded-lg hover:scale-[1.03] transition-all duration-300 ease-in-out " +
                poppinsfont
              }
            >
              Apply Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Vacancies;
