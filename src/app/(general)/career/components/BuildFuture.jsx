"use client";
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { Clock, MapPin, Paperclip, Phone, Send } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import "./BuildFuture.css";

export default function CareerForm() {
  const contactDetails = [
    {
      icon: (
        <Phone size={24} strokeWidth={0.5} stroke="#2548EF" fill="#2548EF" />
      ),
      label: "Requesting A Call:",
      text: "9815111199",
    },
    {
      icon: (
        <Clock size={24} strokeWidth={1.5} stroke="#FFFFFF" fill="#2548EF" />
      ),
      label: "Open Hours:",
      text: "10 am - 5 pm",
    },
    {
      icon: (
        <MapPin size={24} strokeWidth={1.5} stroke="#FFFFFF" fill="#2548EF" />
      ),
      label: "Location:",
      text: "Dhobighat, Lalitpur, Nepal",
    },
  ];

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    resume: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setFormData((prev) => ({ ...prev, resume: e.target.files[0] }));
  };

  return (
    <div className="container py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2  w-full h-full bg-white">
        <div className="w-full flex flex-col justify-center items-center">
          <div className="space-y-6">
            <div className="flex sm:flex-row flex-col gap-4">
              <div className="md:w-1/2">
                <label
                  htmlFor="name"
                  className={
                    "font-[400] text-base leading-7 text-[#242424] " +
                    dmsansfont
                  }
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Your Name"
                  className="w-full p-3 border rounded-full outline-none"
                  onChange={handleChange}
                />
              </div>
              <div className=" md:w-1/2">
                <label
                  htmlFor="phone"
                  className={
                    "block font-[400] text-base leading-7 text-[#242424] " +
                    dmsansfont
                  }
                >
                  Your Phone
                </label>
                <div className="w-full p-3 border rounded-full  flex justify-between">
                  <input
                    type="text"
                    id="phone"
                    name="phone"
                    placeholder="Your Phone"
                    className="outline-none w-full"
                    onChange={handleChange}
                  />
                  <span className=" flex items-center justify-center text-[#727272]">
                    <Phone size={16} stroke="#2447EF" fill="#2447EF" />
                  </span>
                </div>
              </div>
            </div>
            <div className="">
              <label
                htmlFor="email"
                className={
                  " font-[400] text-base leading-7 text-[#242424] " + dmsansfont
                }
              >
                Your Email
              </label>
              <div className=" p-3 border rounded-full flex justify-between">
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Your Email"
                  className="w-full outline-none"
                  onChange={handleChange}
                />
                <span className=" flex items-center justify-center text-[#727272]">
                  <Send size={16} stroke="#2447EF" />
                </span>
              </div>
            </div>
            <div className="">
              <label
                htmlFor="resume-file"
                className={
                  "block font-[400] text-base leading-7 text-[#242424] " +
                  dmsansfont
                }
              >
                CV/Resume
              </label>
              <div className="w-full">
                <input
                  type="file"
                  id="resume-file"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <div
                  onClick={() => document.getElementById("resume-file").click()}
                  className="w-full h-32 flex justify-between p-4 border border-gray-300 rounded-2xl text-[#727272] cursor-pointer"
                >
                  AttachYourCV/Resume
                  <span
                    onClick={() =>
                      document.getElementById("resume-file").click()
                    }
                    className="text-[#727272] cursor-pointer"
                  >
                    <Paperclip size={16} stroke="#2447EF" />
                  </span>
                </div>
              </div>
            </div>
            <button
              className={
                "w-full p-3 font-[600] text-sm leading-7 bg-gradient-to-r from-[#2447EF] to-[#4666FE] text-white rounded-md hover:scale-[1.03] transition-all duration-300 ease-in-out " +
                poppinsfont
              }
            >
              Send
            </button>
          </div>
        </div>

        <div className="w-full flex flex-col justify-center items-center  p-6">
          <div>
            <div
              className={
                " flex gap-2 font-[600] text-xs leading-3 tracking-wide text-[#2447F0] " +
                poppinsfont
              }
            >
              <span>TALENT COMMUNITY</span>{" "}
              <Image
                src="/images/career/arrow.svg"
                height={7.89}
                width={42}
                alt=""
              />
            </div>
            <h1
              className={
                "text-gradient font-[700] text-[45px] leading-[54px] max-w-[522px] py-2  " +
                montserratfont
              }
            >
              Build Your Future with Nest Nepal
            </h1>
            <p
              className={
                " font-[400] text-xs leading-5 text-[#727272] max-w-[518px] pb-4 " +
                dmsansfont
              }
            >
              Join Nest Nepal Digital Solution Pvt. Ltd., a leader in Nepal’s
              hosting and cloud service provider! Work in an innovative environment with exciting
              challenges, collaborate on impactful web hosting projects, and
              help shape the digital future—locally and globally.
            </p>
            <div className="space-y-4">
              {contactDetails.map((item, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="flex justify-center items-center">
                    {item.icon}
                  </div>
                  <div>
                    <span
                      className={
                        " font-[400] text-sm leading-7 text-[#727272] " +
                        dmsansfont
                      }
                    >
                      {item.label}
                    </span>
                    <br />
                    <span
                      className={
                        "font-[600] text-base leading-6 text-[#242424] " +
                        dmsansfont
                      }
                    >
                      {item.text}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
