"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";

const Section = ({ title, children, className }) => {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div className={`mb-8 border-[#DEDEE2] border-b pb-6 ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex justify-between items-center w-full mb-4 text-left"
      >
        <h2 className="text-[18px]! font-bold">{title}</h2>
        {isOpen
          ? <Minus className="text-gray-400 shrink-0" size={20} />
          : <Plus className="text-gray-400 shrink-0" size={20} />
        }
      </button>
      <div className={`grid transition-all duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <div className="flex flex-col gap-0.5">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section;
