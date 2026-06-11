'use client'

import Image from 'next/image'
import { useState, useEffect } from 'react'


export default function Timer() {
  // Set target date to 5 days from now
  const [targetDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 10);
    d.setHours(0, 0, 0, 0);
    return d;
  });
  function getTimeLeft(targetDate) {
    const now = new Date();
    const diff = targetDate.getTime() - now.getTime();
    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    return { days, hours, minutes, seconds };
  }
  const [timeLeft, setTimeLeft] = useState(getTimeLeft(targetDate));
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft(targetDate));
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center gap-3 md:gap-6">
        <div className="text-center">
          <div className="text-xl 3xl:text-3xl font-bold text-blue-300">00</div>
          <div className="text-xs md:text-sm text-gray-600">Days</div>
        </div>
        <div className="text-blue-500">:</div>
        <div className="text-center">
          <div className="text-xl 3xl:text-3xl font-bold text-blue-300">00</div>
          <div className="text-xs md:text-sm text-gray-600">Hrs</div>
        </div>
        <div className="text-blue-500">:</div>
        <div className="text-center">
          <div className="text-xl 3xl:text-3xl font-bold text-blue-300">00</div>
          <div className="text-xs md:text-sm text-gray-600">Min</div>
        </div>
        <div className="text-blue-500">:</div>
        <div className="text-center">
          <div className="text-xl 3xl:text-3xl font-bold text-blue-300">00</div>
          <div className="text-xs md:text-sm text-gray-600">Sec</div>
        </div>
      </div>
    )
  }

  const formatNumber = (num) => String(num).padStart(2, '0')

  return (
    // <div className="flex flex-col items-center">     
    <div className="flex flex-col items-center md:items-center min-w-max">
    <Image
        src="/ads/offer.svg"
        alt="Valentine's Special Offer"
        width={180}
        height={20}
        className=""
        priority
      />
      
      <div className="flex -translate-y-3 leading-none justify-center gap-2 md:gap-4">
        <div className="text-center">
          <div className="text-2xl 3xl:text-4xl font-bold text-blue-600">{formatNumber(timeLeft.days)}</div>
          <div className="text-xs md:text-sm text-gray-600 font-medium leading-none">Days</div>
        </div>
        <div className="text-blue-500 text-2xl 3xl:text-3xl">:</div>
        <div className="text-center">
          <div className="text-2xl 3xl:text-4xl font-bold text-blue-600">{formatNumber(timeLeft.hours)}</div>
          <div className="text-xs md:text-sm text-gray-600 leading-none font-medium">Hrs</div>
        </div>
        <div className="text-blue-500 text-2xl 3xl:text-3xl">:</div>
        <div className="text-center">
          <div className="text-2xl 3xl:text-4xl font-bold text-blue-600">{formatNumber(timeLeft.minutes)}</div>
          <div className="text-xs md:text-sm text-gray-600 font-medium leading-none">Min</div>
        </div>
        <div className="text-blue-500 text-2xl 3xl:text-3xl">:</div>
        <div className="text-center">
          <div className="text-2xl 3xl:text-4xl font-bold text-blue-600">{formatNumber(timeLeft.seconds)}</div>
          <div className="text-xs md:text-sm text-gray-600 font-medium leading-none">Sec</div>
        </div>
      </div>
    </div>
  )
}
