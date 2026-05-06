import React from "react";

const CustomButton = ({
  rounded,
  children,
  type,
  bg_color,
  px,
  py,
  className,
  icon,
  ...props
}) => {
  return (
    <button
      {...props}
      className={`${className} ${rounded || "rounded-xl"} ${px || "px-4"} ${py || "py-3.5"} ${bg_color || "bg-[#3174F0]"} text-white flex gap-3 justify-center items-center font-medium text-[16px] tracking-[0px] cursor-pointer`}
    >
      {children}
      {icon && <i>{icon}</i>}
    </button>
  );
};

export default CustomButton;
