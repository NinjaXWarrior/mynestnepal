"use client";

import Image from "next/image";
import React, { useRef, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { PulseLoader } from "react-spinners";
import { XCircle } from "lucide-react";


export default function Quotemodel({ onClose }) {
  const [loading, setLoading] = useState<boolean>(false);
  const [reCaptchaToken, setReCaptchaToken] = useState<string | null>(null);

  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    phoneNumber: "",
    message: "",
    productInterested: "",
  });

  const onCaptchaChange = (token) => {
    if (token) {
      setReCaptchaToken(token);
    }
  };

  function validatePhoneNumber(phoneNumber) {
    const regex = /^\d{10}$/;
    return regex.test(phoneNumber);
  }

  function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  const handleGetQuote = async () => {
    if (!formData.fullName || !formData.fullName.trim()) {
      toast.error("Please enter your full name !");
      return;
    }

    if (!formData.email || !formData.email.trim()) {
      toast.error("Please enter your email !");
      return;
    }

    if (!validateEmail(formData.email)) {
      toast.error("Please enter a valid email address !");
      return;
    }

    if (!formData.phoneNumber || !formData.phoneNumber.trim()) {
      toast.error("Please enter your phone number !");
      return;
    }

    if (!validatePhoneNumber(formData.phoneNumber)) {
      toast.error("Please enter a valid phone number !");
      return;
    }

    if (!formData.message || !formData.message.trim()) {
      toast.error("Please enter your requirement !");
      return;
    }

    if (!reCaptchaToken) {
      toast.error("Please verify that you are not a robot !");
      return;
    }

    setLoading(true);

    const data = {
      fullName: formData.fullName,
      phoneNumber: formData.phoneNumber,
      email: formData.email,
      productInterested: formData.productInterested || "General Inquiry",
      message: formData.message,
      agreeTerms: true,
      recaptcha: reCaptchaToken,
    };

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        body: JSON.stringify(data),
      });

      const responseJson = await response.json();

      if (!response.ok) {
        toast.error(responseJson.error || responseJson.message);
      } else {
        setFormData({
          fullName: "",
          email: "",
          phoneNumber: "",
          message: "",
          productInterested: "",
        });

      

        setReCaptchaToken(null);
        toast.success("Quote request sent successfully!");
        onClose();
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    }

    setLoading(false);
  };

  return (
    <div className="p-4 sm:p-10 fixed inset-0  z-[200] bg-black/20 backdrop-blur-lg flex justify-center py-10 items-center">
      <div className="grid bg-white sm:p-4 lg:p-8 shadow-2xl w-full max-w-5xl rounded-2xl no-scrollbar mx-auto relative min-h-[60vh] lg:min-h-[80vh] max-h-[90vh] overflow-auto md:grid-cols-2 gap-5">
        <button
          onClick={onClose}
          className="absolute cursor-pointer text-gray-300 hover:text-blue-500 top-4 right-4 rounded-lg"
        >
          <XCircle className="size-5 lg:size-6" />
        </button>

        <div className="bg-blue-600 text-white pt-6 flex flex-col justify-end h-full rounded-xl overflow-hidden">
          <div className="flex flex-col relative justify-center items-center">
            <div className="flex gap-2 items-center">
              <Image
                src={"/Nest_logo.png"}
                alt="logo"
                width={140}
                height={18}
              />
            </div>

            <div className="mt-6 text-center">
              <h3 className="text-xl font-semibold">
                Get Immediate Assistance.
              </h3>
              <p>Request a Call with our Industry Experts.</p>
            </div>
          </div>

          <div className="w-full hidden md:block h-full z-20 relative">
            <Image
              src={"/Appointment_min.webp"}
              fill
              alt="Get a Quote Image"
              className="object-contain object-bottom"
            />
          </div>
        </div>

        <form
          className="p-6 xl:p-8"
          onSubmit={(e) => {
            e.preventDefault();
            handleGetQuote();
          }}
        >
          <ToastContainer />
          
          <div className="space-y-2 sm:space-y-4">
            <div>
              <h2 className="text-2xl font-semibold lg:text-3xl">
                Book your appointment
              </h2>
              <p className="text-[14px] lg:text-lg">
                Schedule Easily, Connect Instantly.
              </p>
            </div>

            <div className="mt-6">
              <label className="block ml-2 mb-2 font-bold text-left">Full Name</label>
              <input
                type="text"
                name="fullName"
                placeholder="Jane Doe"
                value={formData.fullName}
                onChange={(e) =>
                  setFormData({ ...formData, fullName: e.target.value })
                }
                className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                required
              />
            </div>

            <div>
              <label className="block ml-2 mb-2 font-semibold text-left">Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="jane@example.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block ml-2 mb-1 font-bold text-left">Phone no.</label>
                <input
                  type="text"
                  name="phoneNumber"
                  placeholder="98XXXXXXXX"
                  value={formData.phoneNumber}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      phoneNumber: e.target.value,
                    })
                  }
                  className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block ml-2 mb-1 font-bold text-left">Product Interested</label>
                <input
                  type="text"
                  name="productInterested"
                  placeholder="Bulk SMS"
                  value={formData.productInterested}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      productInterested: e.target.value,
                    })
                  }
                  className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  required
                />
              </div>
            </div>

         
            <div>
              <label className="block ml-2 mb-1 text-left font-bold">Requirement</label>
              <textarea
                name="message"
                placeholder="Your Description"
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className="w-full px-3 min-h-20 lg:min-h-40 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                required
              />
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-4">
            
            <button
              type="submit"
              disabled={loading}
              className="bg-[#146DE1] text-white px-4 py-2 rounded-xl flex items-center justify-center disabled:bg-blue-400"
            >
              {loading ? (
                <PulseLoader size={10} color="white" />
              ) : (
                "Book Your Call"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
