"use client";

import React, { useState, useEffect } from "react";

const OfferTimer = ({ timerRef }) => {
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
      const endDate = new Date("Sun Apr 14 2024 23:59:59 GMT+0545 (Nepal Time)");
      const now = new Date();

      const timeLeft = endDate.getTime() - now.getTime();
      if (timeLeft < 0) return;

      setTimer(Math.trunc(timeLeft / 1000));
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

export default OfferTimer;
