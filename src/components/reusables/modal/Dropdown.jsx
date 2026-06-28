"use client";

import { useEffect, useRef, memo } from "react";

function Dropdown({ open, onClose, trigger, content, className = "relative w-full" }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onClose();
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open, onClose]);

  return (
    <div ref={ref} className={className}>
      {trigger}
      {open && (
        <div className="absolute top-full left-0 mt-1 w-full z-1000 bg-white border border-gray-200 rounded-md shadow-lg">
          {content}
        </div>
      )}
    </div>
  );
}

export default memo(Dropdown);
