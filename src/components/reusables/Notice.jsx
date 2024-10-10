import { X } from "lucide-react";
import React, { useState } from "react";
import { poppinsfont } from "../font/poppins";

export default function Notice() {
  // State to manage visibility of the notice
  const [isVisible, setIsVisible] = useState(true);

  // Hide the notice on click
  const handleClose = () => {
    setIsVisible(false);
  };

  // Render nothing if the notice is dismissed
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
          Our official support numbers will be unavailable until October 16th due to the Dashain festival. Please refer to the "Contact Us" menu for alternative numbers.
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
