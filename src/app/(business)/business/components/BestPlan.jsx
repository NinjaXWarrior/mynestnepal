"use client";

import React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Modal from "@/components/reusables/Modal";
import Button from "@/components/reusables/Button";

const BestPlan = () => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [activeProduct, setActiveProduct] = React.useState(null);
  const [activeTab, setActiveTab] = React.useState("gsuite");
  const [currentOrder, setCurrentOrder] = React.useState(0);
  const [previousOrder, setPreviousOrder] = React.useState(0);

  const updatePreviousOrder = () => {
    setPreviousOrder(currentOrder);
  };

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        customProduct={activeProduct}
      />
      <div id="plans" className="my-12 container">
        <div className="w-full flex md:items-center md:justify-center items-start justify-center flex-col bg-[#F1F1FF] py-10 rounded-xl overflow-hidden">
          <div className="text-center px-4">
            {" "}
            <h2
              className={
                "font-[800] text-[22px] sm:text-3xl md:text-[40px] text-[#242424] md:leading-[44px] " +
                montserratfont
              }
            >
              Find the Best <span className="text-[#2347EF]">Plans</span> that
              suits your <span className="text-[#2347EF]">business</span>.
            </h2>
            <h3
              className={
                "text-[#393939] font-[500] text-sm sm:text-[18px] mt-2 " +
                poppinsfont
              }
            >
              Whether you’re just starting your business or ready to level up,
              there is a plan for you.
            </h3>
          </div>
          <div className="md:max-w-[100%] w-full mt-4 px-10">
            <div
              className={
                "bg-[#fafaff] py-2 px-2 mt-6 w-full shadow-md grid grid-col-1 md:grid-cols-7 items-center justify-between gap-4 rounded-full " +
                poppinsfont
              }
              role="tablist"
              aria-label="Workspace and Hosting Options"
            >
              <button
                id="tab-gsuite"
                role="tab"
                aria-selected={activeTab === "gsuite"}
                aria-controls="panel-gsuite"
                tabIndex={activeTab === "gsuite" ? 0 : -1}
                onClick={() => {
                  updatePreviousOrder();
                  setActiveTab("gsuite");
                  setActiveProduct(null);
                  setCurrentOrder(1);
                }}
                className={
                  activeTab === "gsuite"
                    ? "text-[14px] flex items-center justify-center gap-2 w-full py-[10px] px-[12px] bg-white border-[1px] border-[#1919B3] rounded-full"
                    : "text-[14px] flex items-center justify-start md:justify-center gap-2 w-full py-[10px] px-[12px] text-start md:text-center rounded-full"
                }
              >
                Google Workspace
              </button>
              <button
                id="tab-zoho"
                role="tab"
                aria-selected={activeTab === "zoho"}
                aria-controls="panel-zoho"
                tabIndex={activeTab === "zoho" ? 0 : -1}
                onClick={() => {
                  updatePreviousOrder();
                  setActiveTab("zoho");
                  setActiveProduct(null);
                  setCurrentOrder(2);
                }}
                className={
                  activeTab === "zoho"
                    ? "text-[14px] flex items-center justify-center gap-2 w-full py-[10px] px-[12px] bg-white border-[1px] border-[#1919B3] rounded-full"
                    : "text-[14px] flex items-center justify-start md:justify-center gap-2 w-full py-[10px] px-[12px] text-start md:text-center rounded-full"
                }
              >
                Zoho Workspace
              </button>
              <button
                id="tab-microsoft"
                role="tab"
                aria-selected={activeTab === "microsoft"}
                aria-controls="panel-microsoft"
                tabIndex={activeTab === "microsoft" ? 0 : -1}
                onClick={() => {
                  updatePreviousOrder();
                  setActiveTab("microsoft");
                  setActiveProduct(null);
                  setCurrentOrder(3);
                }}
                className={
                  activeTab === "microsoft"
                    ? "text-[14px] flex items-center justify-center gap-2 w-full py-[10px] px-[12px] bg-white border-[1px] border-[#1919B3] rounded-full"
                    : "text-[14px] flex items-center justify-start md:justify-center gap-2 w-full py-[10px] px-[12px] text-start md:text-center rounded-full"
                }
              >
                MS Office 365
              </button>
              <button
                id="tab-web-hosting"
                role="tab"
                aria-selected={activeTab === "web-hosting"}
                aria-controls="panel-web-hosting"
                tabIndex={activeTab === "web-hosting" ? 0 : -1}
                className={
                  activeTab === "web-hosting"
                    ? "text-[14px] flex items-center justify-center gap-2 w-full py-[10px] px-[12px] bg-white border-[1px] border-[#1919B3] rounded-full"
                    : "text-[14px] flex items-center justify-start md:justify-center gap-2 w-full py-[10px] px-[12px] text-start md:text-center rounded-full"
                }
                onClick={() => {
                  updatePreviousOrder();
                  setActiveTab("web-hosting");
                  setActiveProduct(null);
                  setCurrentOrder(4);
                }}
              >
                Web Hosting
              </button>
              <button
                id="tab-ecommerce-hosting"
                role="tab"
                aria-selected={activeTab === "ecommerce-hosting"}
                aria-controls="panel-ecommerce-hosting"
                tabIndex={activeTab === "ecommerce-hosting" ? 0 : -1}
                className={
                  activeTab === "ecommerce-hosting"
                    ? "text-[14px] flex items-center justify-center gap-2 w-full py-[10px] px-[12px] bg-white border-[1px] border-[#1919B3] rounded-full"
                    : "text-[14px] flex items-center justify-start md:justify-center gap-2 w-full py-[10px] px-[12px] text-start md:text-center rounded-full"
                }
                onClick={() => {
                  updatePreviousOrder();
                  setActiveTab("ecommerce-hosting");
                  setActiveProduct(null);
                  setCurrentOrder(5);
                }}
              >
                Ecommerce Hosting
              </button>
              <button
                id="tab-cloud-hosting"
                role="tab"
                aria-selected={activeTab === "cloud-hosting"}
                aria-controls="panel-cloud-hosting"
                tabIndex={activeTab === "cloud-hosting" ? 0 : -1}
                className={
                  activeTab === "cloud-hosting"
                    ? "text-[14px] flex items-center justify-center gap-2 w-full py-[10px] px-[12px] bg-white border-[1px] border-[#1919B3] rounded-full"
                    : "text-[14px] flex items-center justify-start md:justify-center gap-2 w-full py-[10px] px-[12px] text-start md:text-center rounded-full"
                }
                onClick={() => {
                  updatePreviousOrder();
                  setActiveTab("cloud-hosting");
                  setActiveProduct(null);
                  setCurrentOrder(6);
                }}
              >
                Cloud Hosting
              </button>
              <button
                id="tab-nepal-vps"
                role="tab"
                aria-selected={activeTab === "nepal-vps"}
                aria-controls="panel-nepal-vps"
                tabIndex={activeTab === "nepal-vps" ? 0 : -1}
                className={
                  activeTab === "nepal-vps"
                    ? "text-[14px] flex items-center justify-center gap-2 w-full py-[10px] px-[12px] bg-white border-[1px] border-[#1919B3] rounded-full"
                    : "text-[14px] flex items-center justify-start md:justify-center gap-2 w-full py-[10px] px-[12px] text-start md:text-center rounded-full"
                }
                onClick={() => {
                  updatePreviousOrder();
                  setActiveTab("nepal-vps");
                  setActiveProduct(null);
                  setCurrentOrder(7);
                }}
              >
                VPS Hosting
              </button>
            </div>
          </div>
          <AnimatePresence>
            {activeTab === "gsuite" && (
              <motion.div
                key={"gsuite"}
                initial={previousOrder > 1 ? { x: "-100vw" } : { x: "100vw" }}
                animate={{ x: 0 }}
                transition={{ duration: 0.25, origin: 1 }}
                className="mt-16 w-full"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 w-full">
                  <div className="w-full flex flex-col items-start justify-center md:ps-12 md:mt-0 mt-12 order-3 md:order-1">
                    <h3
                      className={
                        "text-[40px] font-[800] text-primaryBlue " +
                        montserratfont
                      }
                    >
                      Google’s Business Starter.
                    </h3>
                    <div className="mt-8 flex flex-col items-start justify-center gap-4">
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/optimized/g-suite/i1.png"
                          alt="Google Drive"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>30 GB</b> Cloud Storage
                        </div>
                      </div>
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/optimized/g-suite/i2.png"
                          alt="Gmail"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          Secured & Personalized <b>Gmail</b>
                        </div>
                      </div>
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/optimized/g-suite/i10.png"
                          alt="Enhanced Security"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          Enhanced <b>Security & Admin</b> Control
                        </div>
                      </div>
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/optimized/g-suite/i6.png"
                          alt="Google Docs"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          Documents with <b>Google Docs.</b>
                        </div>
                      </div>
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/optimized/g-suite/i4.png"
                          alt="Google Meet"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          HD Video Calls <b>(250 Users)</b>
                        </div>
                      </div>
                    </div>
                    <div className="mt-12">
                      {/* <div
                        onClick={() => {
                          setActiveProduct(0);
                          setIsModalOpen(true);
                        }}
                        className={
                          "py-[12px] px-[40px] bg-primaryBlue text-white font-[500] cursor-pointer rounded-md hover:scale-[1.03] duration-300 transition-all ease-in-out " +
                          poppinsfont
                        }
                      >
                        Get A Quote
                      </div> */}
                      <Button
                        onClick={() => {
                          setActiveProduct(0);
                          setIsModalOpen(true);
                        }}
                        className="bg-primaryBlue text-white cursor-pointer"
                      >
                        Get A Quote
                      </Button>
                    </div>
                  </div>
                  <div className="w-full flex items-center justify-start md:justify-end md:pe-12 md:order-2">
                    <div className="relative">
                      <Image
                        src="/images/optimized/business/bp1.png"
                        alt="Google Workspace for Business"
                        width={520}
                        height={420}
                      />
                      <div className="bg-white absolute bottom-28 -left-32 py-3 px-4 rounded-[8px] items-center justify-start gap-2 hidden md:flex">
                        <Image
                          src="/images/optimized/g-suite/i10.png"
                          alt="Enhanced Security & Control"
                          width={30}
                          height={30}
                        />
                        <div className="flex flex-col items-start justify-center">
                          <div
                            className={"font-[500] text-[12px] " + poppinsfont}
                          >
                            Enhanced
                          </div>
                          <div
                            className={"font-[300] text-[10px] " + poppinsfont}
                          >
                            Security & Control
                          </div>
                        </div>
                      </div>
                      <div className="bg-white absolute bottom-10 -left-28 py-3 px-4 rounded-[8px] items-center justify-start gap-2 hidden md:flex">
                        <Image
                          src="/images/optimized/g-suite/i11.png"
                          alt="Standard Endpoint Management"
                          width={30}
                          height={30}
                        />
                        <div className="flex flex-col items-start justify-center">
                          <div
                            className={"font-[500] text-[12px] " + poppinsfont}
                          >
                            Standard
                          </div>
                          <div
                            className={"font-[300] text-[10px] " + poppinsfont}
                          >
                            Endpoint Management
                          </div>
                        </div>
                      </div>
                      <div>
                        <span
                          className={
                            "font-[700] text-[40px] md:text-[48px] text-white absolute left-28 md:left-32 bottom-14 md:bottom-16 " +
                            montserratfont
                          }
                        >
                          <span className="text-[30px] font-[400]">रू. </span>
                          420
                          <span className="text-[16px] font-[400]">/mo</span>
                        </span>
                        <span
                          className={
                            "font-[500] text-[12px] md:text-[14px] text-[#30C296] absolute left-28 md:left-32 bottom-10 md:bottom-12 " +
                            poppinsfont
                          }
                        >
                          with a 1 year term(25% Saving)
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
            {activeTab === "zoho" && (
              <motion.div
                key={"zoho"}
                initial={
                  previousOrder === 2
                    ? { y: "100vh" }
                    : previousOrder > 2
                    ? { x: "-100vw" }
                    : { x: "100vw" }
                }
                animate={{ x: 0, y: 0 }}
                transition={{ duration: 0.25, origin: 1 }}
                className="mt-12 w-full"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 w-full">
                  <div className="w-full flex flex-col items-start justify-center md:ps-12 md:mt-0 mt-12 order-3 md:order-1">
                    <h3
                      className={
                        "text-[40px] font-[800] text-primaryBlue " +
                        montserratfont
                      }
                    >
                      ZOHO’S Mail Lite.
                    </h3>
                    <div className="mt-8 flex flex-col items-start justify-center gap-4">
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/optimized/zoho/i1.png"
                          alt="Zoho Mail"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>5 GB</b> mail storage per user.
                        </div>
                      </div>
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/optimized/zoho/i2.png"
                          alt="IOS & Android"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>Zoho Mail</b> app for iOS & Android
                        </div>
                      </div>
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/optimized/zoho/i3.png"
                          alt="Team Collaboration"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          Streamlined Mobile apps for Team <b>collaboration</b>
                        </div>
                      </div>
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/optimized/zoho/i4.png"
                          alt="Web mail"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>Web </b>Based <b>Mail</b>
                        </div>
                      </div>
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/optimized/zoho/i5.png"
                          alt="Free Migration Tool"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>Free</b> Migration Tool
                        </div>
                      </div>
                    </div>
                    <div className="mt-12">
                      {/* <div
                        onClick={() => {
                          setActiveProduct(0);
                          setIsModalOpen(true);
                        }}
                        className={
                          "py-[12px] px-[40px] bg-primaryBlue text-white font-[500] cursor-pointer rounded-md hover:scale-[1.03] duration-300 transition-all ease-in-out " +
                          poppinsfont
                        }
                      >
                        Get A Quote
                      </div> */}
                      <Button
                        onClick={() => {
                          setActiveProduct(0);
                          setIsModalOpen(true);
                        }}
                        className="bg-primaryBlue text-white cursor-pointer"
                      >
                        Get A Quote
                      </Button>
                    </div>
                  </div>
                  <div className="w-full flex items-center justify-start md:justify-end md:pe-12 md:order-2">
                    <div className="relative">
                      <Image
                        src="/images/optimized/business/bp2.png"
                        alt="Zoho Workplace"
                        width={520}
                        height={420}
                      />
                      <div className="bg-white absolute bottom-28 -left-32 py-3 px-4 rounded-[8px] items-center justify-start gap-2 hidden md:flex">
                        <Image
                          src="/images/optimized/g-suite/i10.png"
                          alt="Enhanced Security"
                          width={30}
                          height={30}
                        />
                        <div className="flex flex-col items-start justify-center">
                          <div
                            className={"font-[500] text-[12px] " + poppinsfont}
                          >
                            Enhanced
                          </div>
                          <div
                            className={"font-[300] text-[10px] " + poppinsfont}
                          >
                            Security & Control
                          </div>
                        </div>
                      </div>
                      <div className="bg-white absolute bottom-10 -left-28 py-3 px-4 rounded-[8px] items-center justify-start gap-2 hidden md:flex">
                        <Image
                          src="/images/optimized/g-suite/i11.png"
                          alt="Standard Endpoint Management"
                          width={30}
                          height={30}
                        />
                        <div className="flex flex-col items-start justify-center">
                          <div
                            className={"font-[500] text-[12px] " + poppinsfont}
                          >
                            Standard
                          </div>
                          <div
                            className={"font-[300] text-[10px] " + poppinsfont}
                          >
                            Endpoint Management
                          </div>
                        </div>
                      </div>
                      <div>
                        <span
                          className={
                            "font-[700] text-[40px] md:text-[48px] text-white absolute left-28 md:left-32 bottom-14 md:bottom-16 " +
                            montserratfont
                          }
                        >
                          <span className="text-[30px] font-[400]">रू. </span>
                          199
                          <span className="text-[16px] font-[400]">/mo</span>
                        </span>
                        <span
                          className={
                            "font-[500] text-[12px] md:text-[14px] text-[#30C296] absolute left-28 md:left-32 bottom-10 md:bottom-12 " +
                            poppinsfont
                          }
                        >
                          with a 1 year term(25% Saving)
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
            {activeTab === "microsoft" && (
              <motion.div
                key={"microsoft"}
                initial={
                  previousOrder === 3
                    ? { y: "100vh" }
                    : previousOrder > 3
                    ? { x: "-100vw" }
                    : { x: "100vw" }
                }
                animate={{ x: 0, y: 0 }}
                transition={{ duration: 0.25, origin: 1 }}
                className="mt-12 w-full"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 w-full">
                  <div className="w-full flex flex-col items-start justify-center md:ps-12 md:mt-0 mt-12 order-3 md:order-1">
                    <h3
                      className={
                        "text-[40px] font-[800] text-primaryBlue " +
                        montserratfont
                      }
                    >
                      Microsoft 365 Business Premium.
                    </h3>
                    <div className="mt-8 flex flex-col items-start justify-center gap-4">
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/optimized/microsoft-ltsc/ic1.png"
                          alt="Cloud Storage"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>1 TB</b> of cloud storage per user.
                        </div>
                      </div>
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/optimized/microsoft-ltsc/ic2.png"
                          alt="Web and Mobile"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>Web and Mobile</b> versions of Microsoft 365 apps
                          only.
                        </div>
                      </div>
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/optimized/microsoft-ltsc/ic3.png"
                          alt="Standard Security"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>Standard security</b>
                        </div>
                      </div>
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/optimized/microsoft-ltsc/ic4.png"
                          alt="24/7 Support"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>Anytime </b>phone and web support.
                        </div>
                      </div>
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/optimized/microsoft-ltsc/ic5.png"
                          alt="Chat, call & meet"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          Chat, call, meet up to <b>300 attendees</b>
                        </div>
                      </div>
                    </div>
                    <div className="mt-12">
                      {/* <div
                        onClick={() => {
                          setActiveProduct(2);
                          setIsModalOpen(true);
                        }}
                        className={
                          "py-[12px] px-[40px] bg-primaryBlue text-white font-[500] cursor-pointer rounded-md hover:scale-[1.03] duration-300 transition-all ease-in-out " +
                          poppinsfont
                        }
                      >
                        Get A Quote
                      </div> */}
                      <Button
                        onClick={() => {
                          setActiveProduct(2);
                          setIsModalOpen(true);
                        }}
                        className="bg-primaryBlue text-white cursor-pointer"
                      >
                        Get A Quote
                      </Button>
                    </div>
                  </div>
                  <div className="w-full flex items-center justify-start md:justify-end md:pe-12 md:order-2">
                    <div className="relative">
                      <Image
                        src="/images/optimized/business/bp3.png"
                        alt="Microsoft 365 for Business"
                        width={520}
                        height={420}
                      />
                      <div className="bg-white absolute bottom-28 -left-32 py-3 px-4 rounded-[8px] items-center justify-start gap-2 hidden md:flex">
                        <Image
                          src="/images/optimized/microsoft-ltsc/ic6.png"
                          alt="Data Control"
                          width={30}
                          height={30}
                        />
                        <div className="flex flex-col items-start justify-center">
                          <div
                            className={"font-[500] text-[12px] " + poppinsfont}
                          >
                            Access & Data
                          </div>
                          <div
                            className={"font-[300] text-[10px] " + poppinsfont}
                          >
                            Control{" "}
                          </div>
                        </div>
                      </div>
                      <div className="bg-white absolute bottom-10 -left-28 py-3 px-4 rounded-[8px] items-center justify-start gap-2 hidden md:flex">
                        <Image
                          src="/images/optimized/microsoft-ltsc/ic7.png"
                          alt="Standard Security"
                          width={30}
                          height={30}
                        />
                        <div className="flex flex-col items-start justify-center">
                          <div
                            className={"font-[500] text-[12px] " + poppinsfont}
                          >
                            Advanced
                          </div>
                          <div
                            className={"font-[300] text-[10px] " + poppinsfont}
                          >
                            Security featuress
                          </div>
                        </div>
                      </div>
                      <div>
                        <span
                          className={
                            "font-[700] text-[40px] md:text-[48px] text-white absolute left-28 md:left-32 bottom-14 md:bottom-16 " +
                            montserratfont
                          }
                        >
                          <span className="text-[30px] font-[400]">रू. </span>
                          X,XXX
                          <span className="text-[16px] font-[400]">/mo</span>
                        </span>
                        <span
                          className={
                            "font-[500] text-[12px] md:text-[14px] text-[#30C296] absolute left-28 md:left-32 bottom-10 md:bottom-12 " +
                            poppinsfont
                          }
                        >
                          Receive Quotation in Your Mail
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
            {activeTab === "web-hosting" && (
              <motion.div
                key={"web-hosting"}
                initial={
                  previousOrder === 4
                    ? { y: "100vh" }
                    : previousOrder > 4
                    ? { x: "-100vw" }
                    : { x: "100vw" }
                }
                animate={{ x: 0, y: 0 }}
                transition={{ duration: 0.25, origin: 1 }}
                className="mt-12 w-full"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 w-full">
                  <div className="w-full flex flex-col items-start justify-center md:ps-12 md:mt-0 mt-12 order-3 md:order-1">
                    <h3
                      className={
                        "text-[40px] font-[800] text-primaryBlue " +
                        montserratfont
                      }
                    >
                      Web Pro for Hosting.
                    </h3>
                    <div className="mt-8 flex flex-col items-start justify-center gap-4">
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/optimized/webhosting/i1.png"
                          alt="Free Domain"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>Free</b> Domain.
                        </div>
                      </div>
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/optimized/webhosting/i2.png"
                          alt="Unlimited Emails"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>Unlimited</b> emails.
                        </div>
                      </div>
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/optimized/webhosting/i3.png"
                          alt="Unlimited SSD Storage"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>Unlimited</b> SSD Storage.
                        </div>
                      </div>
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/optimized/webhosting/i4.png"
                          alt="SSL Certificate"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>Free or (Paid) SSL Certificate </b>: (Rs.4,499.00
                          /yr value).
                        </div>
                      </div>
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/optimized/webhosting/i5.png"
                          alt="Unlimited Hosting"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>Unlimited </b>Hosting
                        </div>
                      </div>
                    </div>
                    <div className="mt-12">
                      {/* <div
                        onClick={() => {
                          setActiveProduct(2);
                          setIsModalOpen(true);
                        }}
                        className={
                          "py-[12px] px-[40px] bg-primaryBlue text-white font-[500] cursor-pointer rounded-md hover:scale-[1.03] duration-300 transition-all ease-in-out " +
                          poppinsfont
                        }
                      >
                        Get A Quote
                      </div> */}
                      <Button
                        onClick={() => {
                          setActiveProduct(2);
                          setIsModalOpen(true);
                        }}
                        className="bg-primaryBlue text-white cursor-pointer"
                      >
                        Get A Quote
                      </Button>
                    </div>
                  </div>
                  <div className="w-full flex items-center justify-start md:justify-end md:pe-12 md:order-2">
                    <div className="relative">
                      <Image
                        src="/images/optimized/business/bp4.png"
                        alt="Business Web Hosting"
                        width={520}
                        height={420}
                      />
                      <div className="bg-white absolute bottom-28 -left-32 py-3 px-4 rounded-[8px] items-center justify-start gap-2 hidden md:flex">
                        <Image
                          src="/images/optimized/webhosting/i6.png"
                          alt="Free Migration Support"
                          width={30}
                          height={30}
                        />
                        <div className="flex flex-col items-start justify-center">
                          <div
                            className={"font-[500] text-[12px] " + poppinsfont}
                          >
                            Free
                          </div>
                          <div
                            className={"font-[300] text-[10px] " + poppinsfont}
                          >
                            Migration Support
                          </div>
                        </div>
                      </div>
                      <div className="bg-white absolute bottom-10 -left-28 py-3 px-4 rounded-[8px] items-center justify-start gap-2 hidden md:flex">
                        <Image
                          src="/images/optimized/webhosting/i7.png"
                          alt="24/7 Support"
                          width={30}
                          height={30}
                        />
                        <div className="flex flex-col items-start justify-center">
                          <div
                            className={"font-[500] text-[12px] " + poppinsfont}
                          >
                            24/7
                          </div>
                          <div
                            className={"font-[300] text-[10px] " + poppinsfont}
                          >
                            Support Available
                          </div>
                        </div>
                      </div>
                      <div>
                        <span
                          className={
                            "font-[700] text-[40px] md:text-[48px] text-white absolute left-28 md:left-32 bottom-14 md:bottom-16 " +
                            montserratfont
                          }
                        >
                          <span className="text-[30px] font-[400]">रू. </span>
                          270
                          <span className="text-[16px] font-[400]">/mo</span>
                        </span>
                        <span
                          className={
                            "font-[500] text-[12px] md:text-[14px] text-[#30C296] absolute left-28 md:left-32 bottom-10 md:bottom-12 " +
                            poppinsfont
                          }
                        >
                          with a 3 year term(70% Saving)
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
            {activeTab === "ecommerce-hosting" && (
              <motion.div
                key={"ecommerce-hosting"}
                initial={
                  previousOrder === 5
                    ? { y: "100vh" }
                    : previousOrder > 5
                    ? { x: "-100vw" }
                    : { x: "100vw" }
                }
                animate={{ x: 0, y: 0 }}
                transition={{ duration: 0.25, origin: 1 }}
                className="mt-12 w-full"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 w-full">
                  <div className="w-full flex flex-col items-start justify-center md:ps-12 md:mt-0 mt-12 order-3 md:order-1">
                    <h3
                      className={
                        "text-[40px] font-[800] text-primaryBlue " +
                        montserratfont
                      }
                    >
                      Ecommerce Extreme Hosting.
                    </h3>
                    <div className="mt-8 flex flex-col items-start justify-center gap-4">
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/optimized/webhosting/i1.png"
                          alt="Free Domain"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>Free</b> .com/.net/.org Domain.
                        </div>
                      </div>
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/optimized/reseller-hosting/ic2.png"
                          alt="Free Website Migration"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>Free</b> Website Migration.
                        </div>
                      </div>
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/optimized/webhosting/i3.png"
                          alt="Dedicated Ram"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>4 GB</b> Dedicated LVE RAM.
                        </div>
                      </div>
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/optimized/webhosting/i4.png"
                          alt="SSL Certificate"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>Free or (Paid) SSL Certificate </b>: (Rs.4,499.00
                          /yr value).
                        </div>
                      </div>
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/optimized/ecom-hosting/i1.png"
                          alt="Unmetered Bandwidth"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          Unmetered Bandwidth, nvme SSD & Databases..
                        </div>
                      </div>
                    </div>
                    <div className="mt-12">
                      {/* <div
                        onClick={() => {
                          setActiveProduct(1);
                          setIsModalOpen(true);
                        }}
                        className={
                          "py-[12px] px-[40px] bg-primaryBlue text-white font-[500] cursor-pointer rounded-md hover:scale-[1.03] duration-300 transition-all ease-in-out " +
                          poppinsfont
                        }
                      >
                        Get A Quote
                      </div> */}
                      <Button
                        onClick={() => {
                          setActiveProduct(1);
                          setIsModalOpen(true);
                        }}
                        className="bg-primaryBlue text-white cursor-pointer"
                      >
                        Get A Quote
                      </Button>
                    </div>
                  </div>
                  <div className="w-full flex items-center justify-start md:justify-end md:pe-12 md:order-2">
                    <div className="relative">
                      <Image
                        src="/images/optimized/business/bp6.png"
                        alt="Ecommerce Hosting"
                        width={520}
                        height={420}
                      />
                      <div className="bg-white absolute bottom-28 -left-32 py-3 px-4 rounded-[8px] items-center justify-start gap-2 hidden md:flex">
                        <Image
                          src="/images/optimized/webhosting/i6.png"
                          alt="Free Migration"
                          width={30}
                          height={30}
                        />
                        <div className="flex flex-col items-start justify-center">
                          <div
                            className={"font-[500] text-[12px] " + poppinsfont}
                          >
                            Free
                          </div>
                          <div
                            className={"font-[300] text-[10px] " + poppinsfont}
                          >
                            Migration Support
                          </div>
                        </div>
                      </div>
                      <div className="bg-white absolute bottom-10 -left-28 py-3 px-4 rounded-[8px] items-center justify-start gap-2 hidden md:flex">
                        <Image
                          src="/images/optimized/webhosting/i7.png"
                          alt="24/7 Support"
                          width={30}
                          height={30}
                        />
                        <div className="flex flex-col items-start justify-center">
                          <div
                            className={"font-[500] text-[12px] " + poppinsfont}
                          >
                            24/7
                          </div>
                          <div
                            className={"font-[300] text-[10px] " + poppinsfont}
                          >
                            Support Available
                          </div>
                        </div>
                      </div>
                      <div>
                        <span
                          className={
                            "font-[700] text-[40px] md:text-[48px] text-white absolute left-28 md:left-32 bottom-14 md:bottom-16 " +
                            montserratfont
                          }
                        >
                          <span className="text-[30px] font-[400]">रू. </span>
                          3,333
                          <span className="text-[16px] font-[400]">/mo</span>
                        </span>
                        <span
                          className={
                            "font-[500] text-[12px] md:text-[14px] text-[#30C296] absolute left-28 md:left-32 bottom-10 md:bottom-12 " +
                            poppinsfont
                          }
                        >
                          best value for the price available
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
            {activeTab === "cloud-hosting" && (
              <motion.div
                key={"cloud-hosting"}
                initial={
                  previousOrder === 6
                    ? { y: "100vh" }
                    : previousOrder > 6
                    ? { x: "-100vw" }
                    : { x: "100vw" }
                }
                animate={{ x: 0, y: 0 }}
                transition={{ duration: 0.25, origin: 1 }}
                className="mt-12 w-full"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 w-full">
                  <div className="w-full flex flex-col items-start justify-center md:ps-12 md:mt-0 mt-12 order-3 md:order-1">
                    <h3
                      className={
                        "text-[40px] font-[800] text-primaryBlue " +
                        montserratfont
                      }
                    >
                      Cloud Babbal Hosting.
                    </h3>
                    <div className="mt-8 flex flex-col items-start justify-center gap-4">
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/optimized/webhosting/i1.png"
                          alt="Free Domain"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>Free</b> .com/.net/.org Domain.
                        </div>
                      </div>
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/optimized/wordpress-hosting/i1.png"
                          alt="Unlimited Email Accounts"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>Unlimited</b> Email Accounts.
                        </div>
                      </div>
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/optimized/cloud-hosting/ic1.png"
                          alt="Unimited SSD Storage"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>Unlimited</b> nvme SSD Storage.
                        </div>
                      </div>
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/optimized/reseller-hosting/ic2.png"
                          alt="Unlimited Website"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>Unlimited</b> Websites.
                        </div>
                      </div>
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/optimized/cloud-hosting/ic2.png"
                          alt="Unlimited MySQL Databases"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>Unlimited</b> MySQL Databases.
                        </div>
                      </div>
                    </div>
                    <div className="mt-12">
                      {/* <div
                        onClick={() => {
                          setActiveProduct(2);
                          setIsModalOpen(true);
                        }}
                        className={
                          "py-[12px] px-[40px] bg-primaryBlue text-white font-[500] cursor-pointer rounded-md hover:scale-[1.03] duration-300 transition-all ease-in-out " +
                          poppinsfont
                        }
                      >
                        Get A Quote
                      </div> */}
                      <Button
                        onClick={() => {
                          setActiveProduct(2);
                          setIsModalOpen(true);
                        }}
                        className="bg-primaryBlue text-white cursor-pointer"
                      >
                        Get A Quote
                      </Button>
                    </div>
                  </div>
                  <div className="w-full flex items-center justify-start md:justify-end md:pe-12 md:order-2">
                    <div className="relative">
                      <Image
                        src="/images/optimized/business/bp8.png"
                        alt="Cloud Hosting for Business"
                        width={520}
                        height={420}
                      />
                      <div className="bg-white absolute bottom-28 -left-32 py-3 px-4 rounded-[8px] items-center justify-start gap-2 hidden md:flex">
                        <Image
                          src="/images/optimized/wordpress-hosting/i3.png"
                          alt="99.99% Uptime Guarantee"
                          width={30}
                          height={30}
                        />
                        <div className="flex flex-col items-start justify-center">
                          <div
                            className={"font-[500] text-[12px] " + poppinsfont}
                          >
                            99.99 %
                          </div>
                          <div
                            className={"font-[300] text-[10px] " + poppinsfont}
                          >
                            Uptime Gurantee
                          </div>
                        </div>
                      </div>
                      <div className="bg-white absolute bottom-10 -left-28 py-3 px-4 rounded-[8px] items-center justify-start gap-2 hidden md:flex">
                        <Image
                          src="/images/optimized/webhosting/i7.png"
                          alt="24/7 Support"
                          width={30}
                          height={30}
                        />
                        <div className="flex flex-col items-start justify-center">
                          <div
                            className={"font-[500] text-[12px] " + poppinsfont}
                          >
                            24/7
                          </div>
                          <div
                            className={"font-[300] text-[10px] " + poppinsfont}
                          >
                            Support Available
                          </div>
                        </div>
                      </div>
                      <div>
                        <span
                          className={
                            "font-[700] text-[40px] md:text-[48px] text-white absolute left-28 md:left-32 bottom-14 md:bottom-16 " +
                            montserratfont
                          }
                        >
                          <span className="text-[30px] font-[400]">रू. </span>
                          390
                          <span className="text-[16px] font-[400]">/mo</span>
                        </span>
                        <span
                          className={
                            "font-[500] text-[12px] md:text-[14px] text-[#30C296] absolute left-28 md:left-32 bottom-10 md:bottom-12 " +
                            poppinsfont
                          }
                        >
                          with a 3 year term(70% Saving)
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
            {activeTab === "nepal-vps" && (
              <motion.div
                key={"nepal-vps"}
                initial={
                  previousOrder === 7
                    ? { y: "100vh" }
                    : previousOrder > 7
                    ? { x: "-100vw" }
                    : { x: "100vw" }
                }
                animate={{ x: 0, y: 0 }}
                transition={{ duration: 0.25, origin: 1 }}
                className="mt-12 w-full"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 w-full">
                  <div className="w-full flex flex-col items-start justify-center md:ps-12 md:mt-0 mt-12 order-3 md:order-1">
                    <h3
                      className={
                        "text-[40px] font-[800] text-primaryBlue " +
                        montserratfont
                      }
                    >
                      NP Ultimate Hosting.
                    </h3>
                    <div className="mt-8 flex flex-col items-start justify-center gap-4">
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/optimized/nepal-vps/ic1.png"
                          alt="16 GB RAM"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>16 GB</b> RAM
                        </div>
                      </div>
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/optimized/nepal-vps/ic2.png"
                          alt="240 GB NvME SSD Storage"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>240 GB</b> NvME SSD Storage
                        </div>
                      </div>
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/optimized/nepal-vps/ic3.png"
                          alt="8 vCPU"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>8 vCPU</b>
                        </div>
                      </div>
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/optimized/nepal-vps/ic4.png"
                          alt="20TB Traffic"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>20TB</b> Traffic
                        </div>
                      </div>
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/optimized/nepal-vps/ic5.png"
                          alt="IPv4 Address"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>1 IPv4</b> Address
                        </div>
                      </div>
                    </div>
                    <div className="mt-12">
                      {/* <div
                        onClick={() => {
                          setActiveProduct(3);
                          setIsModalOpen(true);
                        }}
                        className={
                          "py-[12px] px-[40px] bg-primaryBlue text-white font-[500] cursor-pointer rounded-md hover:scale-[1.03] duration-300 transition-all ease-in-out " +
                          poppinsfont
                        }
                      >
                        Get A Quote
                      </div> */}
                      <Button
                        onClick={() => {
                          setActiveProduct(3);
                          setIsModalOpen(true);
                        }}
                        className="bg-primaryBlue text-white cursor-pointer"
                      >
                        Get A Quote
                      </Button>
                    </div>
                  </div>
                  <div className="w-full flex items-center justify-start md:justify-end md:pe-12 md:order-2">
                    <div className="relative">
                      <Image
                        src="/images/optimized/business/bp9.png"
                        alt="VPS Hosting"
                        width={520}
                        height={420}
                      />
                      <div className="bg-white absolute bottom-28 -left-32 py-3 px-4 rounded-[8px] items-center justify-start gap-2 hidden md:flex">
                        <Image
                          src="/images/optimized/nepal-vps/ic6.png"
                          alt="Unmetered Bandwidth"
                          width={30}
                          height={30}
                        />
                        <div className="flex flex-col items-start justify-center">
                          <div
                            className={"font-[500] text-[12px] " + poppinsfont}
                          >
                            Unmetered
                          </div>
                          <div
                            className={"font-[300] text-[10px] " + poppinsfont}
                          >
                            Bandwidth and Traffic
                          </div>
                        </div>
                      </div>
                      <div className="bg-white absolute bottom-10 -left-28 py-3 px-4 rounded-[8px] items-center justify-start gap-2 hidden md:flex">
                        <Image
                          src="/images/optimized/nepal-vps/ic7.png"
                          alt="Firewall and DDos Protection"
                          width={30}
                          height={30}
                        />
                        <div className="flex flex-col items-start justify-center">
                          <div
                            className={"font-[500] text-[12px] " + poppinsfont}
                          >
                            Firewall and
                          </div>
                          <div
                            className={"font-[300] text-[10px] " + poppinsfont}
                          >
                            DDos Protection
                          </div>
                        </div>
                      </div>
                      <div>
                        <span
                          className={
                            "font-[700] text-[40px] md:text-[48px] text-white absolute left-28 md:left-32 bottom-14 md:bottom-16 " +
                            montserratfont
                          }
                        >
                          <span className="text-[30px] font-[400]">रू. </span>
                          16,800
                          <span className="text-[16px] font-[400]">/mo</span>
                        </span>
                        <span
                          className={
                            "font-[500] text-[12px] md:text-[14px] text-[#30C296] absolute left-28 md:left-32 bottom-10 md:bottom-12 " +
                            poppinsfont
                          }
                        >
                          best value for the price available
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
};

export default BestPlan;
