"use client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useState, useRef } from "react";
import { montserratfont } from "../font/montserrat";
import Button from "../reusables/Button";

gsap.registerPlugin(ScrollTrigger);

// Global variable to track if popup has been shown
let popupShown = false;

export default function Popup() {
  const containerRef = useRef(null);
  const popupRef = useRef(null);

  const [isVisible, setIsVisible] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  const targetDate = new Date("2025-10-27T23:59:59");

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({ days: "00", hours: "00", minutes: "00", seconds: "00" });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      });
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Check if popup has been shown before using the global variable
    if (!popupShown) {
      const handleMouseLeave = (e) => {
        if (e.clientY <= 0) {
          setIsVisible(true);
          // Set the global variable to indicate popup has been shown
          popupShown = true;
          // Remove the event listener since we only want to show it once
          document.removeEventListener("mouseleave", handleMouseLeave);
        }
      };

      document.addEventListener("mouseleave", handleMouseLeave);

      return () => document.removeEventListener("mouseleave", handleMouseLeave);
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (popupRef.current && !popupRef.current.contains(e.target)) {
        setIsVisible(false);
      }
    };

    if (isVisible) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isVisible]);

  const handleCloseButtonClick = (e) => {
    e.stopPropagation();
    setIsVisible(false);
  };

  const handleGrabDealsClick = (e) => {
    e.preventDefault();
    setIsVisible(false);

    const plansSection = document.getElementById("plans");
    if (plansSection) {
      plansSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div ref={containerRef} className="relative overflow-hidden z-50">
      <div className="container">
        {isVisible && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/60">
            <div ref={popupRef} className="">
              <div className="flex justify-center items-center my-12 rounded-2xl">
                <div className="bg-gradient-to-br from-[#F5FBFF] to-[#FFFFE0] md:bg-[url('/images/optimized/dashain/popup.png')] bg-cover relative rounded-2xl">
                  <button
                    onClick={handleCloseButtonClick}
                    className="absolute -top-2 -right-2 md:-top-4 md:-right-4 z-50 p-1 bg-gradient-to-b from-[#FF3B06] to-[#C10202] rounded-full w-8 h-8 flex items-center justify-center "
                  >
                    <X size={24} strokeWidth={4} color="#fff" />
                  </button>{" "}
                  <div className="p-6">
                    {" "}
                    <Image
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public"
                      alt="Popup Image"
                      width={191}
                      height={25}
                    />
                  </div>
                  <div className="grid md:grid-cols-10 md:gap-8 p-10 max-w-[350px] sm:max-w-[400px] md:max-w-[850px]">
                    <div className="md:col-span-4">
                      <div className="md:absolute bottom-40 left-24 flex justify-center items-center">
                        <div className="rounded-xl overflow-hidden shadow-lg w-fit">
                          <div className="bg-[#FA3715] px-4 py-1 text-center">
                            <p className="text-white font-extrabold text-[13px] leading-[120%] py-1">
                              Promo Code
                            </p>
                          </div>
                          <div className="bg-white px-4 py-2 text-center">
                            <p
                              className={
                                "text-transparent bg-clip-text bg-gradient-to-r from-[#FA3715] to-[#FCA51D] font-extrabold text-[27px] leading-[120%] " +
                                montserratfont
                              }
                            >
                              dashain82
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="md:col-span-6 flex flex-col justify-center my-4">
                      <p
                        className={
                          "font-semibold text-lg md:text-2xl leading-[120%] text-[#F9A21B] " +
                          montserratfont
                        }
                      >
                        Hurry! Grab the offer before it ends
                      </p>
                      <div className="flex items-center gap-0.5 sm:gap-1.5 my-4">
                        <div className="border border-[#FA6A14] shadow-md rounded-md h-10 w-8 text-center flex justify-center items-center">
                          <p className="text-lg sm:text-[20px] font-bold text-[#FA6A14]">
                            {timeLeft.days[0]}
                          </p>
                        </div>
                        <div className="border border-[#FA6A14] shadow-md rounded-md h-10 w-8 text-center flex justify-center items-center">
                          <p className="text-lg sm:text-[20px] font-bold text-[#FA6A14]">
                            {timeLeft.days[1]}
                          </p>
                        </div>

                        <span
                          className={
                            "text-[27px] font-extrabold text-[#FA6A14] leading-[120%] " +
                            montserratfont
                          }
                        >
                          :
                        </span>

                        <div className="border border-[#FA6A14] shadow-md rounded-md h-10 w-8 text-center flex justify-center items-center">
                          <p className="text-lg sm:text-[20px] font-bold text-[#FA6A14]">
                            {timeLeft.hours[0]}
                          </p>
                        </div>
                        <div className="border border-[#FA6A14] shadow-md rounded-md h-10 w-8 text-center flex justify-center items-center">
                          <p className="text-lg sm:text-[20px] font-bold text-[#FA6A14]">
                            {timeLeft.hours[1]}
                          </p>
                        </div>

                        <span
                          className={
                            "text-[27px] font-extrabold text-[#FA6A14] leading-[120%] " +
                            montserratfont
                          }
                        >
                          :
                        </span>

                        <div className="border border-[#FA6A14] shadow-md rounded-md h-10 w-8 text-center flex justify-center items-center">
                          <p className="text-lg sm:text-[20px] font-bold text-[#FA6A14]">
                            {timeLeft.minutes[0]}
                          </p>
                        </div>

                        <div className="border border-[#FA6A14] shadow-md rounded-md h-10 w-8 text-center flex justify-center items-center">
                          <p className="text-lg sm:text-[20px] font-bold text-[#FA6A14]">
                            {timeLeft.minutes[1]}
                          </p>
                        </div>

                        <span
                          className={
                            "text-[27px] font-extrabold text-[#FA6A14] leading-[120%] " +
                            montserratfont
                          }
                        >
                          :
                        </span>

                        <div className="border border-[#FA6A14] shadow-md rounded-md h-10 w-8 text-center flex justify-center items-center">
                          <p className="text-lg sm:text-[20px] font-bold text-[#FA6A14]">
                            {timeLeft.seconds[0]}
                          </p>
                        </div>
                        <div className="border border-[#FA6A14] shadow-md rounded-md h-10 w-8 text-center flex justify-center items-center">
                          <p className="text-lg sm:text-[20px] font-bold text-[#FA6A14]">
                            {timeLeft.seconds[1]}
                          </p>
                        </div>
                      </div>

                      <h2
                        className={
                          "text-[24px] md:text-[35px] font-extrabold leading-[120%] text-[#2E2E2E] mb-2 " +
                          montserratfont
                        }
                      >
                        Fly High This Dashain, Shine Bright This Tihar
                      </h2>

                      <p
                        className={
                          "text-[15px] md:text-base font-semibold leading-[150%] text-[#565759] md:mt-2 mb-4 " +
                          montserratfont
                        }
                      >
                        Enjoy up to 80% off on hosting plans & exclusive offers
                        on domains and cloud solutions this festive season.
                        Limited-time festive dakshina from Nest Nepal!
                      </p>
                      <p
                        className={
                          "absolute bottom-0 right-5 text-xs font-semibold leading-[120%] text-[#565759] mt-2 mb-4 z-[1] " +
                          montserratfont
                        }
                      >
                        *T&C Applied
                      </p>

                      <div className="flex">
                        <Button
                          href="#plans"
                          className="bg-gradient-to-r from-[#FA3715] to-[#F98313] text-white"
                          onClick={handleGrabDealsClick}
                        >
                          Grab Festive Deals
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
