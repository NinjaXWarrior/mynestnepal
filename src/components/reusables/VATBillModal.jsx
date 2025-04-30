"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Check, MoveUpRight, X } from "lucide-react";
import Image from "next/image";
import React, { useState } from "react";
import { dmsansfont } from "../font/dmsans";
import { poppinsfont } from "../font/poppins";
const Modal = ({ isModalOpen, setIsModalOpen }) => {
  const [sent, setSent] = React.useState(false);
  const points = [
    "Helping businesses thrive in today's fast-paced online world.",
    "Delivering reliable digital solutions tailored to your needs.",
    "Offering power digital transformation for every enterprises.",
    "Helping you innovate & stay ahead in Nepal's digital landscape.",
    "Delivering real value, support, and success, beyond our services.",
  ];

  const [formData, setFormData] = useState({
    invoiceNo: "20116420977",
    companyName: "",
    companyAddress: "",
    contactNo: "",
    vatNo: "",
    physicalDelivery: "",
    agreeTerms: false,
  });

  const [errors, setErrors] = useState({
    companyName: "",
    companyAddress: "",
    contactNo: "",
    vatNo: "",
    physicalDelivery: "",
    agreeTerms: "",
  });

  const validateForm = () => {
    let isValid = true;
    const newErrors = {
      companyName: "",
      companyAddress: "",
      contactNo: "",
      vatNo: "",
      physicalDelivery: "",
      agreeTerms: "",
    };

    // Company Name validation
    if (!formData.companyName.trim()) {
      newErrors.companyName = "Company name is required";
      isValid = false;
    }

    // Company Address validation
    if (!formData.companyAddress.trim()) {
      newErrors.companyAddress = "Company address is required";
      isValid = false;
    }

    // Contact No validation
    if (!formData.contactNo.trim()) {
      newErrors.contactNo = "Contact number is required";
      isValid = false;
    } else if (!/^\d{7,15}$/.test(formData.contactNo)) {
      newErrors.contactNo = "Invalid contact number";
      isValid = false;
    }

    // VAT No validation
    if (!formData.vatNo.trim()) {
      newErrors.vatNo = "VAT number is required";
      isValid = false;
    } else if (!/^\d{9,15}$/.test(formData.vatNo)) {
      newErrors.vatNo = "Invalid VAT number (9-15 digits)";
      isValid = false;
    }

    // Physical Delivery validation
    if (!formData.physicalDelivery) {
      newErrors.physicalDelivery = "Please select an option";
      isValid = false;
    }

    // Terms agreement validation
    if (!formData.agreeTerms) {
      newErrors.agreeTerms = "You must agree to the terms";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      console.log("Form submitted with data:", formData);
    }
    setFormData({
      invoiceNo: "20116420977",
      companyName: "",
      companyAddress: "",
      contactNo: "",
      vatNo: "",
      physicalDelivery: "",
      agreeTerms: false,
    });
  };

  return (
    <AnimatePresence>
      {isModalOpen && (
        <div>
          <div
            className="fixed top-0 left-0 right-0 bottom-0 bg-black bg-opacity-50 z-[100]"
            onClick={() => {
              setSent(false);
              setIsModalOpen(false);
            }}
          ></div>
          <motion.div
            initial={{ x: 0, y: 0 }}
            animate={{ x: "-50%", y: "-50%" }}
            exit={{ x: 0, y: 0 }}
            transition={{ duration: 0.3 }}
            className={
              sent
                ? "top-[50%] left-[50%] right-[auto] bottom-[auto] z-[101] max-h-[85vh] shadow-md rounded-2xl overflow- overflow-y-scroll fixed bg-white max-w-[90%] w-full md:w-auto md:max-w-[1200px]"
                : "top-[50%] left-[50%] right-[auto] bottom-[auto] z-[101] max-h-[85vh] shadow-md rounded-2xl overflow-hidden overflow-y-scroll fixed bg-white max-w-[90%] w-full md:max-w-[1200px]"
            }
          >
            <div className="absolute top-2 right-2 w-[50px] h-[50px] bg-[#1919B3] rounded-[50%] text-white flex items-center justify-center z-[102]">
              <button
                onClick={() => {
                  setSent(false);
                  setIsModalOpen(false);
                }}
              >
                <X />
              </button>
            </div>
            {!sent && (
              <div className="flex items-center justify-center p-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 w-full max-w-6xl  gap-4 overflow-hidden">
                  <div>
                    <h2
                      className={
                        "font-[500] text-[22px] leading-5 pt-4 pb-8 " +
                        poppinsfont
                      }
                    >
                      Generate VAT bill
                    </h2>
                    <form className="space-y-6" onSubmit={handleSubmit}>
                      <div className="gap-2 flex flex-col">
                        <label
                          className={
                            "font-[400] text-sm leading-5 " + poppinsfont
                          }
                        >
                          Invoice no :
                        </label>
                        <input
                          type="text"
                          name="invoiceNo"
                          className={
                            "w-full border rounded-lg px-3 py-2.5 text-sm bg-gray-100 text-gray-500 " +
                            dmsansfont
                          }
                          placeholder="1234567890"
                          disabled
                          value={formData.invoiceNo}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="gap-2 flex flex-col">
                        <label
                          htmlFor="companyName"
                          className={
                            "font-[400] text-sm leading-5 " + poppinsfont
                          }
                        >
                          Company Name :
                        </label>
                        <input
                          type="text"
                          name="companyName"
                          id="companyName"
                          className={
                            `w-full border rounded-lg px-3 py-2.5 text-sm ${
                              errors.companyName ? "border-red-500" : ""
                            }` + dmsansfont
                          }
                          placeholder="Enter company name"
                          autoComplete="off"
                          value={formData.companyName}
                          onChange={handleChange}
                        />
                        {errors.companyName && (
                          <p className="text-red-500 text-xs">
                            {errors.companyName}
                          </p>
                        )}
                      </div>

                      <div className="gap-2 flex flex-col">
                        <label
                          htmlFor="companyaddress"
                          className={
                            "font-[400] text-sm leading-5 " + poppinsfont
                          }
                        >
                          Company address :
                        </label>
                        <input
                          type="text"
                          id="companyaddress"
                          name="companyAddress"
                          className={
                            `w-full border rounded-lg px-3 py-2.5 text-sm ${
                              errors.companyAddress ? "border-red-500" : ""
                            }` + dmsansfont
                          }
                          placeholder="Enter company address"
                          value={formData.companyAddress}
                          onChange={handleChange}
                        />
                        {errors.companyAddress && (
                          <p className="text-red-500 text-xs">
                            {errors.companyAddress}
                          </p>
                        )}
                      </div>

                      <div className="gap-2 flex flex-col">
                        <label
                          htmlFor="contact"
                          className={
                            "font-[400] text-sm leading-5 " + poppinsfont
                          }
                        >
                          Contact no :
                        </label>
                        <input
                          type="text"
                          name="contactNo"
                          id="contact"
                          className={
                            `w-full border rounded-lg px-3 py-2.5 text-sm ${
                              errors.contactNo ? "border-red-500" : ""
                            }` + dmsansfont
                          }
                          placeholder="Enter contact number"
                          value={formData.contactNo}
                          onChange={handleChange}
                        />
                        {errors.contactNo && (
                          <p className="text-red-500 text-xs">
                            {errors.contactNo}
                          </p>
                        )}
                      </div>

                      <div className="gap-2 flex flex-col">
                        <label
                          htmlFor="vat"
                          className={
                            "font-[400] text-sm leading-5 " + poppinsfont
                          }
                        >
                          VAT no :
                        </label>
                        <input
                          type="text"
                          name="vatNo"
                          id="vat"
                          className={
                            `w-full border rounded-lg px-3 py-2.5 text-sm ${
                              errors.vatNo ? "border-red-500" : ""
                            }` + dmsansfont
                          }
                          placeholder="Enter VAT number"
                          value={formData.vatNo}
                          onChange={handleChange}
                        />
                        {errors.vatNo && (
                          <p className="text-red-500 text-xs">{errors.vatNo}</p>
                        )}
                      </div>

                      <div className="gap-2 flex flex-col">
                        <label
                          className={
                            "font-[400] text-sm leading-5 block mb-1 " +
                            poppinsfont
                          }
                        >
                          Physical Delivery
                        </label>
                        <div className="flex items-center gap-4">
                          <label className="flex items-center space-x-2">
                            <input
                              type="radio"
                              name="physicalDelivery"
                              value="yes"
                              className="#4981F5 w-6 h-6"
                              checked={formData.physicalDelivery === "yes"}
                              onChange={handleChange}
                            />
                            <span
                              className={
                                "font-[500] text-sm leading-5 " + poppinsfont
                              }
                            >
                              Yes
                            </span>
                          </label>
                          <label className="flex items-center space-x-2">
                            <input
                              type="radio"
                              name="physicalDelivery"
                              value="no"
                              className="#4981F5 h-6 w-6"
                              checked={formData.physicalDelivery === "no"}
                              onChange={handleChange}
                            />
                            <span
                              className={
                                "font-[500] text-sm leading-5 " + poppinsfont
                              }
                            >
                              No
                            </span>
                          </label>
                        </div>
                        {errors.physicalDelivery && (
                          <p className="text-red-500 text-xs">
                            {errors.physicalDelivery}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center space-x-2">
                        <label className="flex items-center space-x-2 ">
                          <input
                            type="checkbox"
                            name="agreeTerms"
                            className={
                              `h-4 w-4 ${
                                errors.agreeTerms ? "border-red-500" : ""
                              }` + dmsansfont
                            }
                            checked={formData.agreeTerms}
                            onChange={handleChange}
                          />
                          <p className={"text-sm " + poppinsfont}>
                            I agree to the terms and conditions applied*
                          </p>
                        </label>
                        {errors.agreeTerms && (
                          <p className="text-red-500 text-xs">
                            {errors.agreeTerms}
                          </p>
                        )}
                      </div>

                      <button
                        type="submit"
                        className={
                          "w-full bg-gradient-to-r from-[#467BF3] to-[#579EFC] text-white lg:text-nowrap font-medium text-[14.5px] py-3 rounded-sm px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                          dmsansfont
                        }
                      >
                        Request for VAT bill
                      </button>
                    </form>
                  </div>

                  <div className="grid sm:grid-rows-9 bg-[#F8F8F8] relative rounded-2xl">
                    <div className="sm:row-span-4 bg-gradient-to-r from-[#0448C1] to-[#3F7AFE] sm:bg-[url('/images/optimized/VATBillModal/image.png')] bg-cover bg-center relative rounded-t-2xl">
                      <div className="p-8">
                        <Image
                          src="/images/optimized/VATBillModal/nest.png"
                          width={189}
                          height={21}
                          alt=""
                        />
                      </div>
                      <div className="p-8">
                        <p
                          className={
                            "font-[700] text-[28px] text-white max-w-[292px] " +
                            poppinsfont
                          }
                        >
                          Soar to the Summit of Digital Excellence With Nest
                          Nepal
                        </p>
                      </div>
                    </div>
                    {/* <div className="lg:absolute top-[38%] left-28">
            <div className="flex items-center gap-4 lg:bg-white rounded-xl p-3">
              <div className="">
                <Image
                  src="/vat/hover.png"
                  alt="Nest Nepal Logo"
                  width={73}
                  height={73}
                />
              </div>
              <div className="flex flex-col">
                <p className="font-poppins font-[600] text-xl leading-10 text-[#868686]">
                  1C / 2G
                </p>
                <div className="flex items-center gap-2">
                  <span className="font-poppins font-[600] text-xl leading-5 text-[#1D1D1D]">
                    रु. 1260 per month
                  </span>
                  <span className="font-dmsans font-[500] text-xs leading-5 text-white bg-[#FF5A43] rounded-full px-3 py-0.5">
                    50% off
                  </span>
                </div>
              </div>
            </div>
          </div> */}
                    <div className="sm:row-span-5 flex flex-col items-start justify-center">
                      <ul className="space-y-6 p-4">
                        {points.map((point, index) => (
                          <li key={index} className="flex items-center gap-4">
                            <span>
                              <Check
                                color="#5191F9"
                                strokeWidth={5}
                                size={18}
                              />
                            </span>
                            <span
                              className={
                                "font-[400] text-base leading-6 text-[#494949] " +
                                dmsansfont
                              }
                            >
                              {point}
                            </span>
                          </li>
                        ))}
                        <span
                          className={
                            "w-fit pt-3 font-[600] text-base leading-5 text-[#2E2E2E] flex items-center gap-2 cursor-pointer border-b-2 border-[#5191F9] pb-0.5 hover:scale-[1.03] transition-all ease-in-out duration-300 " +
                            poppinsfont
                          }
                        >
                          Learn more <MoveUpRight size={16} strokeWidth={3} />
                        </span>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {sent && (
              <div className="p-10 flex flex-col items-center justify-center">
                <div>
                  <Image
                    src="/images/home/checktick.jpg"
                    width={200}
                    height={200}
                  />
                </div>
                <div>
                  <div className="font-semibold text-4xl mt-4 text-center">
                    Your request has been sent!
                  </div>
                  <div className="text-[14.5px] mt-4 text-gray-600 text-center flex items-center justify-center">
                    <div className="max-w-[550px]">
                      Our team will get back to you within few hours,{" "}
                      <span className="font-[500]">
                        meanwhile we have sent you with your company profile in
                        your email.
                      </span>
                    </div>
                  </div>
                </div>
                <div className="mt-10 flex items-center justify-center w-full">
                  <button
                    disabled={loading}
                    onClick={() => {
                      setSent(false);
                      setIsModalOpen(false);
                    }}
                    className={
                      "border-2 border-blue-600 bg-transparent text-black font-[500] text-[13px] py-[12px] px-[15px] rounded-[8px] w-fit " +
                      poppinsfont
                    }
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
