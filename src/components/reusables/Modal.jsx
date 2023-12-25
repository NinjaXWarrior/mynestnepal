"use client";

import React from "react";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { poppinsfont } from "../font/poppins";
import { AnimatePresence } from "framer-motion";
import ReactSlider from "react-slider";
import "./Modal.css";
import { montserratfont } from "../font/montserrat";
import Image from "next/image";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styled from "styled-components";
import { useRef } from "react";
import ModalCard from "./ModalCard";
import productData from "./ModalProductData.json";

const Modal = ({ isModalOpen, setIsModalOpen, activeTab, setActiveTab }) => {
  const [activeProduct, setActiveProduct] = React.useState(null);
  const windowSize = useRef([]);

  if (typeof window !== "undefined") {
    windowSize.current[0] = window.innerWidth;
    windowSize.current[1] = window.innerHeight;
  }

  const [quoteData, setQuoteData] = React.useState({
    fullName: "",
    phoneNumber: 0,
    email: "",
    companyName: "",
    countryRegion: "",
    noUsers: 0,
    wantMigrate: false,
    currentWorkspace: false,
    selectedProduct: {},
  });

  var settings = {
    dots: true,
    dotsClass: "custom-dots",
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    adaptiveHeight: true,
    arrows: false,
    initialSlide:
      windowSize.current[0] > 768
        ? activeProduct < 2
          ? 0
          : activeProduct - 2
        : activeProduct
        ? activeProduct
        : 0,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          initialSlide: 3,
        },
      },
    ],
  };

  const ref = useRef(null);

  const SliderWrap = styled.div`
    .slick-slider {
      margin-top: 3.5rem;
      -webkit-user-select: text;
      -khtml-user-select: text;
      -moz-user-select: text;
      -ms-user-select: text;
      user-select: text;

      .slick-list {
        overflow: hidden !important;
        .slick-track {
          display: flex !important;
          .slick-slide {
            height: inherit !important;
            div {
              height: 100% !important;
            }
          }
        }
      }

      .custom-dots {
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        margin-top: 2.5rem !important;
        position: absolute !important;
        left: calc(43%);
      }

      @media only screen and (max-width: 768px) {
        .custom-dots {
          top: 0;
          left: 0;
          right: 0;
          margin-top: -3.5rem !important;
        }
      }

      .custom-dots li:not(.slick-active) {
        width: 60px !important;
      }

      .custom-dots li {
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
      }

      .custom-dots li button {
        width: 35px !important;
        height: 7px !important;
        padding: 0 !important;
        background-color: black !important;
        border-radius: 10px !important;
        opacity: 0.25 !important;
        text-indent: -9999px;
      }

      .custom-dots li.slick-active button {
        width: 60px !important;
        opacity: 1 !important;
      }
    }
  `;

  useEffect(() => {
    const body = document.querySelector("html");

    if (isModalOpen) {
      body.classList.add("overflow-hidden");
    } else {
      body.classList.remove("overflow-hidden");
    }
  }, [isModalOpen]);

  useEffect(() => {
    productData.map((d, index) => {
      if (d.category === activeTab) {
        if (activeProduct != null) {
          d.data.map((d, index) => {
            if (d.productKey === activeProduct) {
              return setQuoteData({
                ...quoteData,
                selectedProduct: {
                  ...quoteData.selectedProduct,
                  title: d.title,
                  description: d.description,
                  price: d.price,
                },
              });
            }
          });
        } else {
          return setQuoteData({
            ...quoteData,
            selectedProduct: {
              category: d.category,
            },
          });
        }
      }
    });
  }, [activeProduct, activeTab]);

  useEffect(() => {
    console.log(quoteData);
  }, [quoteData]);

  return (
    <AnimatePresence>
      {isModalOpen && (
        <div>
          <div
            className="fixed top-0 left-0 right-0 bottom-0 bg-black bg-opacity-50 z-[9999]"
            onClick={() => setIsModalOpen(false)}
          ></div>
          <motion.div
            initial={{ x: 0, y: 0 }}
            animate={{ x: "-50%", y: "-50%" }}
            exit={{ x: 0, y: 0 }}
            transition={{ duration: 0.3 }}
            className="top-[50%] left-[50%] right-[auto] bottom-[auto] z-[99999] -translate-x-[50%] -translate-y-[50%] max-h-[85vh] shadow-md rounded-2xl overflow-hidden absolute bg-white max-w-[90%] md:max-w-[80%] p-8 md:px-20 md:py-10 w-full"
          >
            <div className="absolute top-6 right-6 w-[30px] h-[30px] bg-[#1919B3] rounded-[50%] text-white flex items-center justify-center z-[99999]">
              <button onClick={() => setIsModalOpen(false)}>
                <X />
              </button>
            </div>
            <div className="quote-scrollable overflow-scroll max-h-[80vh] md:max-h-[76vh]">
              <div className="flex items-center justify-center flex-col relative">
                <div className="mt-14">
                  <div
                    className={
                      "text-3xl md:text-5xl font-[600] text-[#1D2A3B] text-center " +
                      poppinsfont
                    }
                  >
                    Get a Quotation !
                  </div>
                  <div
                    className={
                      "text-[#7A7A7A] font-[400] text-[14px] md:text-[16px] text-center flex w-full items-center justify-center mt-4 " +
                      poppinsfont
                    }
                  >
                    <span className="max-w-[650px]">
                      Streamlined Solutions for Your Budget: Secure Accurate
                      Quotes with Confidence on Our Quotation Platform
                    </span>
                  </div>
                </div>
                <div className="w-full">
                  <div
                    className={
                      "rounded-[24px] bg-[#F4F4F4] py-2 px-2 mt-6 w-full shadow-md flex items-center justify-between gap-4 " +
                      poppinsfont
                    }
                  >
                    <button
                      onClick={() => {
                        setActiveTab("gsuite");
                        setActiveProduct(null);
                      }}
                      className={
                        activeTab === "gsuite"
                          ? "text-[14px] w-full rounded-[24px] py-[10px] px-[12px] bg-white border-[1px] border-[#1919B3]"
                          : "text-[14px] w-full rounded-[24px] py-[10px] px-[12px]"
                      }
                    >
                      G Workspace
                    </button>
                    <button
                      onClick={() => {
                        setActiveTab("zoho");
                        setActiveProduct(null);
                      }}
                      className={
                        activeTab === "zoho"
                          ? "text-[14px] w-full rounded-[24px] py-[10px] px-[12px] bg-white border-[1px] border-[#1919B3]"
                          : "text-[14px] w-full rounded-[24px] py-[10px] px-[12px]"
                      }
                    >
                      Zoho Mail
                    </button>
                    <button
                      onClick={() => {
                        setActiveTab("microsoft");
                        setActiveProduct(null);
                      }}
                      className={
                        activeTab === "microsoft"
                          ? "text-[14px] w-full rounded-[24px] py-[10px] px-[12px] bg-white border-[1px] border-[#1919B3]"
                          : "text-[14px] w-full rounded-[24px] py-[10px] px-[12px]"
                      }
                    >
                      Microsoft 365
                    </button>
                    <button
                      onClick={() => {
                        setActiveTab("web-hosting");
                        setActiveProduct(null);
                      }}
                      className={
                        activeTab === "web-hosting"
                          ? "text-[14px] w-full rounded-[24px] py-[10px] px-[12px] bg-white border-[1px] border-[#1919B3]"
                          : "text-[14px] w-full rounded-[24px] py-[10px] px-[12px]"
                      }
                    >
                      Web Hosting
                    </button>
                    <button
                      onClick={() => {
                        setActiveTab("reseller");
                        setActiveProduct(null);
                      }}
                      className={
                        activeTab === "reseller"
                          ? "text-[14px] w-full rounded-[24px] py-[10px] px-[12px] bg-white border-[1px] border-[#1919B3]"
                          : "text-[14px] w-full rounded-[24px] py-[10px] px-[12px]"
                      }
                    >
                      Reseller
                    </button>
                    <button
                      onClick={() => {
                        setActiveTab("nepal-vps");
                        setActiveProduct(null);
                      }}
                      className={
                        activeTab === "nepal-vps"
                          ? "text-[14px] w-full rounded-[24px] py-[10px] px-[12px] bg-white border-[1px] border-[#1919B3]"
                          : "text-[14px] w-full rounded-[24px] py-[10px] px-[12px]"
                      }
                    >
                      Nepal VPS
                    </button>
                  </div>
                </div>

                <div className="w-full mt-12 md:mb-12 md:mt-0">
                  <SliderWrap>
                    {productData.map((data, index) => (
                      <>
                        {activeTab === "gsuite" &&
                          data.category === "gsuite" && (
                            <Slider {...settings} ref={ref}>
                              {data.data.map((data, index) => (
                                <ModalCard
                                  productKey={data.productKey}
                                  title={data.title}
                                  description={data.description}
                                  price={data.price}
                                  activeProduct={activeProduct}
                                  setActiveProduct={setActiveProduct}
                                />
                              ))}
                            </Slider>
                          )}

                        {activeTab === "zoho" && data.category === "zoho" && (
                          <Slider {...settings} ref={ref}>
                            {data.data.map((data, index) => (
                              <ModalCard
                                productKey={data.productKey}
                                title={data.title}
                                description={data.description}
                                price={data.price}
                                activeProduct={activeProduct}
                                setActiveProduct={setActiveProduct}
                              />
                            ))}
                          </Slider>
                        )}

                        {activeTab === "microsoft" &&
                          data.category === "microsoft" && (
                            <Slider {...settings} ref={ref}>
                              {data.data.map((data, index) => (
                                <ModalCard
                                  productKey={data.productKey}
                                  title={data.title}
                                  description={data.description}
                                  price={data.price}
                                  activeProduct={activeProduct}
                                  setActiveProduct={setActiveProduct}
                                />
                              ))}
                            </Slider>
                          )}

                        {activeTab === "web-hosting" &&
                          data.category === "web-hosting" && (
                            <Slider {...settings} ref={ref}>
                              {data.data.map((data, index) => (
                                <ModalCard
                                  productKey={data.productKey}
                                  title={data.title}
                                  description={data.description}
                                  price={data.price}
                                  activeProduct={activeProduct}
                                  setActiveProduct={setActiveProduct}
                                />
                              ))}
                            </Slider>
                          )}

                        {activeTab === "reseller" &&
                          data.category === "reseller" && (
                            <Slider {...settings} ref={ref}>
                              {data.data.map((data, index) => (
                                <ModalCard
                                  productKey={data.productKey}
                                  title={data.title}
                                  description={data.description}
                                  price={data.price}
                                  activeProduct={activeProduct}
                                  setActiveProduct={setActiveProduct}
                                />
                              ))}
                            </Slider>
                          )}

                        {activeTab === "nepal-vps" &&
                          data.category === "nepal-vps" && (
                            <Slider {...settings} ref={ref}>
                              {data.data.map((data, index) => (
                                <ModalCard
                                  productKey={data.productKey}
                                  title={data.title}
                                  description={data.description}
                                  price={data.price}
                                  activeProduct={activeProduct}
                                  setActiveProduct={setActiveProduct}
                                />
                              ))}
                            </Slider>
                          )}
                      </>
                    ))}
                  </SliderWrap>
                </div>

                <div className={"font-[500] text-2xl mt-10 " + poppinsfont}>
                  Lets Talk !
                </div>
                <div
                  className={
                    "font-[400] text-[#7A7A7A] mt-2 text-center text-[14px] md:text-base " +
                    poppinsfont
                  }
                >
                  Let's Talk: Your voice matters. Share ideas, ask questions,
                  and build connections with us!"
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-10 w-full">
                  <div className="w-full flex flex-col items-center justify-center md:ps-10">
                    <div className="flex flex-col w-full">
                      <span
                        className={
                          "font-[500] text-[13px] text-[#1A1A1A] " + poppinsfont
                        }
                      >
                        Full Name*
                      </span>
                      <input
                        onChange={(e) =>
                          setQuoteData({
                            ...quoteData,
                            fullName: e.target.value,
                          })
                        }
                        type="text"
                        className="text-[14px] border border-[#E6E6E6] focus-within:border-[#676767] focus-within:outline-none duration-300 transition-all ease-in-out py-[10px] px-[15px] rounded-[8px] mt-2"
                      />
                    </div>
                    <div className="flex flex-col w-full mt-4">
                      <span
                        className={
                          "font-[500] text-[13px] text-[#1A1A1A] " + poppinsfont
                        }
                      >
                        Phone Number
                      </span>
                      <input
                        onChange={(e) =>
                          setQuoteData({
                            ...quoteData,
                            phoneNumber: e.target.value,
                          })
                        }
                        type="number"
                        className="text-[14px] border border-[#E6E6E6] focus-within:border-[#676767] focus-within:outline-none duration-300 transition-all ease-in-out py-[10px] px-[15px] rounded-[8px] mt-2"
                      />
                    </div>
                    <div className="flex flex-col w-full mt-4">
                      <span
                        className={
                          "font-[500] text-[13px] text-[#1A1A1A] " + poppinsfont
                        }
                      >
                        Email*
                      </span>
                      <input
                        onChange={(e) =>
                          setQuoteData({
                            ...quoteData,
                            email: e.target.value,
                          })
                        }
                        type="email"
                        className="border border-[#E6E6E6] focus-within:border-[#676767] focus-within:outline-none duration-300 transition-all ease-in-out py-[10px] px-[15px] rounded-[8px] mt-2"
                      />
                    </div>
                    <div className="flex flex-col w-full mt-4">
                      <span
                        className={
                          "font-[500] text-[13px] text-[#1A1A1A] " + poppinsfont
                        }
                      >
                        Company Name*
                      </span>
                      <input
                        onChange={(e) =>
                          setQuoteData({
                            ...quoteData,
                            companyName: e.target.value,
                          })
                        }
                        type="text"
                        className="text-[14px] border border-[#E6E6E6] focus-within:border-[#676767] focus-within:outline-none duration-300 transition-all ease-in-out py-[10px] px-[15px] rounded-[8px] mt-2"
                      />
                    </div>
                    <div className="flex flex-col w-full mt-4">
                      <span
                        className={
                          "font-[500] text-[13px] text-[#1A1A1A] " + poppinsfont
                        }
                      >
                        Country / Region*
                      </span>
                      <input
                        onChange={(e) =>
                          setQuoteData({
                            ...quoteData,
                            countryRegion: e.target.value,
                          })
                        }
                        type="text"
                        className="text-[14px] border border-[#E6E6E6] focus-within:border-[#676767] focus-within:outline-none duration-300 transition-all ease-in-out py-[10px] px-[15px] rounded-[8px] mt-2"
                      />
                    </div>
                    <div className="flex flex-col w-full mt-8">
                      <span
                        className={
                          "font-[500] text-[13px] text-[#1A1A1A] " + poppinsfont
                        }
                      >
                        For How many users would you like to get Google
                        Workspace ?
                      </span>
                      <ReactSlider
                        className="customSlider mt-4"
                        trackClassName="customSlider-track"
                        thumbClassName="customSlider-thumb"
                        defaultValue={0}
                        max={300}
                        onChange={(value) => {
                          setQuoteData({ ...quoteData, noUsers: value });
                        }}
                        renderThumb={(props, state) => (
                          <div {...props}>
                            {state.valueNow > 0 && state.valueNow < 300 && (
                              <div className="absolute top-4 -left-2 bg-[#1A1A1A] py-[2px] px-[6px] rounded-[4px]">
                                <div className="text-[12px] text-white font-[500]">
                                  {state.valueNow}
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                        withTracks={true}
                      />
                      <div
                        className={
                          "w-full flex items-center justify-between mt-3 font-[400] text-[10px] text-[#7A7A7A] "
                        }
                      >
                        <div>0</div>
                        <div>300</div>
                      </div>
                    </div>
                    <div className="flex flex-row gap-4 md:gap-10 w-full mt-10">
                      <div className="flex flex-col w-full">
                        <span
                          className={
                            "font-[500] text-[13px] text-[#1A1A1A] " +
                            poppinsfont
                          }
                        >
                          Would you like to migrate email from any other
                          Platform to Google Workspace?
                        </span>
                        <div className="mt-4">
                          <label class="switch">
                            <input
                              type="checkbox"
                              checked={quoteData.wantMigrate}
                              onChange={() => {
                                setQuoteData({
                                  ...quoteData,
                                  wantMigrate: !quoteData.wantMigrate,
                                });
                              }}
                            />
                            <span class="slider"></span>
                            <span className="absolute top-2 right-4 text-[14px] font-[500] checked-text">
                              Yes
                            </span>
                            <span className="absolute top-2 left-[1.1rem] text-[14px] font-[500]">
                              No
                            </span>
                          </label>
                        </div>
                        {/* {checked ? "true" : "false"} */}
                      </div>
                      <div className="flex flex-col w-full">
                        <span
                          className={
                            "font-[500] text-[13px] text-[#1A1A1A] " +
                            poppinsfont
                          }
                        >
                          Do you currently have the Google workspace
                          subscription for the Domain ?
                        </span>
                        <div className="mt-4">
                          <label class="switch">
                            <input
                              type="checkbox"
                              checked={quoteData.currentWorkspace}
                              onChange={() => {
                                setQuoteData({
                                  ...quoteData,
                                  currentWorkspace: !quoteData.currentWorkspace,
                                });
                              }}
                            />
                            <span class="slider"></span>
                            <span className="absolute top-2 right-4 text-[14px] font-[500] checked-text">
                              Yes
                            </span>
                            <span className="absolute top-2 left-[1.1rem] text-[14px] font-[500]">
                              No
                            </span>
                          </label>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col w-full mt-10">
                      <button
                        className={
                          "bg-[#1A1A1A] text-white font-[500] text-[13px] py-[14px] px-[15px] rounded-[8px] " +
                          poppinsfont
                        }
                      >
                        Submit
                      </button>
                    </div>
                  </div>
                  <div className="w-full flex flex-col items-center justify-start">
                    <div
                      className={
                        "text-[#7A7A7A] font-[500] text-[18px] max-w-[170px] text-center " +
                        montserratfont
                      }
                    >
                      Trusted by the Best Clientele List
                    </div>
                    <div className="mt-6">
                      <Image
                        src="/images/quote/bar.png"
                        width={300}
                        height={300}
                        className="w-[250px]"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-8 mt-7 items-center">
                      <Image
                        src="/images/trusted/7.png"
                        width={200}
                        height={200}
                      />
                      <Image
                        src="/images/trusted/4.png"
                        width={200}
                        height={200}
                      />
                      <Image
                        src="/images/trusted/7.png"
                        width={200}
                        height={200}
                      />
                      <Image
                        src="/images/trusted/4.png"
                        width={200}
                        height={200}
                      />
                      <div className="w-full flex items-end justify-end">
                        <Image
                          src="/images/trusted/1.png"
                          width={100}
                          height={100}
                        />
                      </div>
                      <Image
                        src="/images/trusted/3.png"
                        width={200}
                        height={200}
                      />
                    </div>

                    <div className="mt-16">
                      <div class="flex flex-col gap-4 w-full items-center justify-center">
                        <img
                          loading="lazy"
                          src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/2a129794-477f-4fac-4e4f-5aead76f9300/public"
                          alt="trustpilot"
                          width="150px"
                        />

                        <img
                          loading="lazy"
                          src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c15e762-1d8b-44d5-7612-27ce7d605500/public"
                          alt="5 star rating"
                          width="150px"
                        />
                      </div>
                    </div>

                    <div
                      className={
                        "text-[#7A7A7A] font-[500] text-[18px] max-w-[210px] text-center mt-10 " +
                        montserratfont
                      }
                    >
                      Award winning Web Hosting Company
                    </div>
                    <div className="mt-6">
                      <Image
                        src="/images/quote/bar.png"
                        width={300}
                        height={300}
                        className="w-[250px]"
                      />
                    </div>
                    <div className="mt-6">
                      <ul className="flex flex-row justify-center self-center">
                        <li>
                          <img
                            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/13711a79-75df-431d-8188-518ac227fb00/coverimage"
                            alt="awards"
                          />
                        </li>
                        <li>
                          <img
                            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8fdb7049-9cff-407f-9bcf-4e0614f47900/coverimage"
                            alt="awards"
                          />
                        </li>
                        <li>
                          <img
                            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/242c7945-ae2e-4005-6549-8c0ec7d7bb00/coverimage"
                            alt="awards"
                          />
                        </li>
                        <li>
                          <img
                            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/dc67d28b-e8f1-4836-243b-85e5a94b3900/coverimage"
                            alt="awards"
                          />
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
