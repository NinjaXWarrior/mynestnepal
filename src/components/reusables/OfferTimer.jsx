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
      const endDate = new Date(new Date().getTime() + 3 * 60 * 60 * 1000);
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
    <>
      {formatTime(timer).hours} : {formatTime(timer).minutes} :{" "}
      {formatTime(timer).seconds}
    </>
  );
};

export default OfferTimer;
