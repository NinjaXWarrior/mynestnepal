import { X } from "lucide-react";
import React, { useState } from "react";
import { poppinsfont } from "../font/poppins";

export default function Notice() {
  const [isVisible, setIsVisible] = useState(true);

  const handleClose = () => {
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="bg-[#F4A933] py-[10px] ">
      <div className="container  flex justify-between items-center gap-4 text-white w-full">
        <div
          className={
            " text-sm md:text-base flex justify-center items-center w-full font-semibold" +
            poppinsfont
          }
        >
        </div> 
        <div className="flex justify-end">
          <button onClick={handleClose} aria-label="Close notice">
            <X />
          </button>
        </div>
      </div>
    </div>
  );
}
