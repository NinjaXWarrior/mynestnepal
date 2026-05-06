import Image from "next/image";
import React from "react";

const HowWeWork = ({ tag, title, content, list }) => {
    const icons = [
      "/images/optimized/about/num1.png",
      "/images/optimized/about/num2.png",
      "/images/optimized/about/num3.png",
    ];
  return (
    <section className="bg-linear-to-t from-[#0c1a33] to-[#244d99] relative ">
      <div className="container pt-[4rem] md:pt-[5rem] relative z-10 pb-[3.5rem] md:pb-[4rem] space-y-4">
        <p className=" bg-transparent px-3 py-1 rounded-full border-2 border-white text-white w-fit">
          {tag}
        </p>
        <h2 className=" heading2 text-white">{title}</h2>
        <p className=" paragraph text-white max-w-2xl"> {content}</p>

        <div className=" grid grid-cols-1 lg:grid-cols-3 gap-5 mt-12 ">
          {list.map((step, index) => (
            <div
              key={index}
              className={`flex flex-col h-full gap-3.5 p-5 relative bg-white/10 
rounded-[10px] h-fit 
backdrop-blur-md 
border border-white/20 `}
            >
              <Image
                height={40}
                width={40}
                src={icons[index] || "/images/optimized/about/num1.png"}
                alt="numbers"
                className="object-contain h-auto  w-[40px] mr-auto "
              />
              <h6 className=" text-white heading6">{step.title}</h6>
              <p className=" font-[400] text-[16px] leading-[24px] text-[#D2D2D2]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      <Image
        height={300}
        width={300}
        src={"/images/optimized/about/polygon1.png"}
        alt="numbers"
        className="object-contain h-auto absolute left-0 bottom-0  w-[300px] z-0"
      />
      <Image
        height={300}
        width={300}
        src={"/images/optimized/about/polygon2.png"}
        alt="numbers"
        className="object-contain h-auto absolute right-[15%] bottom-0  w-[300px] z-0 "
      />
    </section>
  );
};

export default HowWeWork;
