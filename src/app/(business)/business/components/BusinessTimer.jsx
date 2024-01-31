"use client";

import React from "react";
import { useState } from "react";
import { useEffect } from "react";

const BusinessTimer = ({ timerRef }) => {
  const [timer, setTimer] = useState(null);
  const useEffectRef = React.useRef(false);

  const formatTime = (time) => {
    let days = Math.floor(time / 86400);
    let hours = Math.floor((time % 86400) / 3600);
    let minutes = Math.floor(((time % 86400) % 3600) / 60);
    let seconds = Math.floor(((time % 86400) % 3600) % 60);

    if (days == -1) {
      days = 7;
    }

    if (hours == -1) {
      hours = 23;
    }

    if (minutes == -1) {
      minutes = 59;
    }

    if (seconds == -1) {
      seconds = 59;
    }

    days = ("0" + days).slice(-2);
    hours = ("0" + hours).slice(-2);
    minutes = ("0" + minutes).slice(-2);
    seconds = ("0" + seconds).slice(-2);

    return { days, hours, minutes, seconds };
  };

  useEffect(() => {
    if (!useEffectRef.current) {
      useEffectRef.current = true;
      const time = localStorage.getItem("time");

      if (time) {
        const now = new Date().getTime();
        const diff = now - time;
        if (diff > 691200000) {
          localStorage.setItem("time", new Date().getTime());
          setTimer(() => 691200);
        } else {
          let seconds = 691200 - diff / 1000;
          setTimer(() => seconds);
        }
      } else {
        localStorage.setItem("time", new Date().getTime());
      }

      timerRef.current = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
  }, []);

  return (
    <div className="flex flex-row items-center justify-start gap-2 mt-8">
      <div className="w-[40px] h-[40px] flex items-center justify-center border relative">
        {formatTime(timer).days}
        <div className="text-[10px] absolute -top-[19px] left-0">Days</div>
      </div>
      <div className="flex items-center justify-center w-fit">:</div>
      <div className="w-[40px] h-[40px] flex items-center justify-center border relative">
        {formatTime(timer).hours}
        <div className="text-[10px] absolute -top-[19px] left-0">Hours</div>
      </div>
      <div className="flex items-center justify-center w-fit">:</div>
      <div className="w-[40px] h-[40px] flex items-center justify-center border relative">
        {formatTime(timer).minutes}
        <div className="text-[10px] absolute -top-[19px] left-0">Minutes</div>
      </div>
      <div className="flex items-center justify-center w-fit">:</div>
      <div className="w-[40px] h-[40px] flex items-center justify-center border relative">
        {formatTime(timer).seconds}
        <div className="text-[10px] absolute -top-[19px] left-0">Seconds</div>
      </div>
    </div>
  );
};

export default BusinessTimer;
