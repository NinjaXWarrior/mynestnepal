"use client";

import React from "react";

function SectionToggle({ activeSection, setActiveSection }) {
  return (
    <div className="flex gap-4 translate-y-4 bg-white rounded-t-2xl p-2 items-center">
      <button 
        onClick={() => setActiveSection("email")}
        className={`px-4 py-3.5 pb-6 flex gap-2 items-center rounded-t-2xl ${
          activeSection === "email" 
            ? "bg-[#0067FF] text-white" 
            : ""
        }`}
      >
        Email & Collaboration Suite
      </button>
      <button 
        onClick={() => setActiveSection("additional")}
        className={`px-4 py-3.5 pb-6 flex gap-2 items-center rounded-t-2xl ${
          activeSection === "additional" 
            ? "bg-[#0067FF] text-white" 
            : ""
        }`}
      >
        Additional Purchase
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M3.75 9L14.25 9M9 14.25L14.25 9L9 3.75" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}

export default SectionToggle;