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
    <div className="hidden bg-[#F4A933]">
      <div className="container  flex justify-between items-center py-2 gap-4 text-white w-full">
        <div
          className={"flex justify-center items-center w-full font-semibold" + poppinsfont}
        >
          Our Telephone Support is not available due to Raksha Bandhan on 19th
          August. We apologize for the inconvenience.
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