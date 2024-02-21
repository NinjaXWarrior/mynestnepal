"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useRef } from "react";

function Ticker({ reference }) {
  const myDiv = useRef();
  const [hour, setHour] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSecond] = useState(0);
  const [show, setShow] = useState("md:hidden");
  useEffect(() => {
    let intersectionObserver = new IntersectionObserver(
      (entries, observe) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) return setShow("translate-y-96");
          else return setShow("translate-y-0");
        });
      },
      { threshold: 0.1, rootMargin: "" }
    );
    intersectionObserver.observe(reference.current);

    let time = 10800;
    setInterval(() => {
      time = time - 1;
      setHour(Math.floor(time / 3600));
      setMinutes(Math.floor((time % 3600) / 60));
      var second = time % 60;
      setSecond(time % 60);
    }, 1000);
  }, []);

  return (
    <div classname="lg:block relative flex" id="myDiv" ref={myDiv}>
      <div
        className={`${show} hidden md:flex flex-col md:flex-row fixed z-40 bottom-0 left-0 justify-center h-auto md:h-20 w-full backdrop-brightness-75 backdrop-blur-md bg-white shadow-lg shadow-black transition-all duration-700 ease-out px-2 md:px-0`}
        id="ticker"
      >
        <div className="order-2 md:order-1 flex items-center justify-center md:gap-8">
          <div
            id="timer"
            className="flex text-2xl text-white font-semibold bg-red-600 h-10 md:h-20 items-center w-44 justify-center"
          >
            <div className="border border-red-600 border-r-white w-12 pr-2">
              {hour < 10 && 0}
              {hour}
            </div>
            <div className="border border-red-600 border-r-white w-12 pl-2 pr-4">
              {minutes < 10 && 0}
              {minutes}
            </div>
            <div className="w-12 pl-4">
              {seconds < 10 && 0}
              {seconds}
            </div>
          </div>
          <div className>
            <p className="text-sm md:text-xl text-[#4F4F4F] text-center">
              Upto <span className="text-red-600 font-semibold">70% Off</span>{" "}
              In Web Hosting + Free Domain &amp; SSL!
            </p>
          </div>
        </div>

        <div className="order-1 md:order-2 flex items-center ms-8 justify-center my-6 md:my-0">
          <div>
            <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-babaal&billingcycle=triennially">
              <button className="h-10 border border-blue-500 hover:bg-blue-500 hover:text-white transition-all ease-in-out duration-300 rounded-lg text-blue-500 px-5 md:px-8 py-1">
                BUY NOW
              </button>
            </Link>
          </div>
          <div
            onClick={() => {
              myDiv.current.style.display = "none";
            }}
            className="bg-primaryBlue absolute left-6 -top-8"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="white"
              className="w-8 h-8 cursor-pointer p-1 font-bold"
              id="closeDiv"
            >
              <path
                fillRule="evenodd"
                d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 01-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Ticker;
