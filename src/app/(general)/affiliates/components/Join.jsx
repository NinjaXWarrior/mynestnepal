"use client";
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import React, { use, useState } from "react";

const Join = () => {
  const [formData, setFormData] = useState({
    fname: "",
    lname: "",
    email: "",
    number: "",
    desc: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);
    alert("Form submitted successfully!");
    setFormData({
      fname: "",
      lname: "",
      email: "",
      number: "",
      desc: "",
    });
  };
  return (
    <div className=" container my-12 bg-gradient-to-r from-[#F6FAFF] to-[#EAF2F9]">
      <div className="grid grid-cols-1 lg:grid-cols-2  relative justify-center items-center">
        <div className="flex flex-col justify-center h-full ">
          <h1 className={"font-[700] text-[22px] leading-[50px] text-[#0166FF] "+ poppinsfont}>
            Contact Us
          </h1>
          <p className={"font-[700] text-4xl leading-[50px] text-[#232323] pb-4 "+ montserratfont}>
            Free to Join
          </p>
          <p className={"font-[400] text-base leading-6 text-[#393939] max-w-[550px] "+ dmsansfont}>
            Fast, secure, and scalable hosting meets opportunity! Join Nepal’s
            top affiliate program and start earning by promoting
            industry-leading WordPress hosting. Tailored for performance,
            reliability, and growth. It’s free to join, easy to start, and built
            for everyone ready to make a digital impact.
          </p>
        </div>
        <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 bottom-8">
          <Image
            src="/images/optimized/affiliates/arrow.png"
            width={300}
            height={115}
            alt=""
          />
        </div>
        <div className="flex items-center justify-center relative py-20">
          <div className="absolute  w-[300px] h-[300px] bg-blue-300 rounded-full blur-3xl opacity-70 top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2"></div>
          <div className="absolute top-8 right-1/3">
            <Image
              src="/images/optimized/affiliates/star.png"
              width={43}
              height={43}
              alt=""
            />
          </div>
          <div className="absolute  top-1/2 left-24">
            <Image
              src="/images/optimized/affiliates/star.png"
              width={28}
              height={28}
              alt=""
            />
          </div>
          <div className="absolute top-1/3 right-28">
            <Image
              src="/images/optimized/affiliates/star.png"
              width={16}
              height={16}
              alt=""
            />
          </div>
          <form
            onSubmit={handleSubmit}
            className="max-w-sm space-y-4 font-dmsans font-[400] text-base leading-6 text-[#9F9F9F] z-[1]"
          >
            <input
              type="text"
              name="fname"
              placeholder="First Name"
              value={formData.fname}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-300 "
              required
            />
            <input
              type="text"
              name="lname"
              placeholder="Last Name"
              value={formData.lname}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-300"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Enter email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-300"
              required
            />
            <input
              type="tel"
              name="number"
              placeholder="Number"
              value={formData.number}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-300"
              required
            />
            <textarea
              name="desc"
              placeholder="Describe your knowledge of online marketing "
              value={formData.desc}
              onChange={handleChange}
              rows="4"
              className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
            <div className="flex justify-end">
              <button
                type="submit"
                className=" py-2.5 px-6 rounded-md bg-gradient-to-r from-[#3160F0] to-[#4A84F1] text-white font-semibold shadow-md hover:opacity-90 transition"
              >
                Contact Us
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Join;
