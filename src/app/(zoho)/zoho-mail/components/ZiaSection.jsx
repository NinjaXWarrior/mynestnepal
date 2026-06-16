import { Check } from "lucide-react";
import Image from "next/image";

const features = [
  "Tailored hosting configurations to meet your business needs.",
  "Custom cloud solutions for scalable and efficient operations.",
  "Seamless integration with existing business tools and software.",
  "Expert guidance to design solutions that fit your requirements.",
  "Flexible options for businesses of all sizes and industries.",
  "Optimized solutions to enhance performance, security, and productivity.",
];

export default function ZiaSection() {
  return (
    <div className="w-full bg-white flex items-center justify-center sm:px-8 lg:px-10 xl:px-8 max-w-[392px] min-[500px]:max-w-[550px] sm:max-w-[600px] md:max-w-[768px] lg:max-w-[1280px] 2xl:max-w-[1650px] mx-auto">
      <div className=" rounded-2xl overflow-hidden relative grid grid-cols-1 md:grid-cols-2 gap-6 items-center pb-7 sm:pb-8 lg:pb-0 pt-7 sm:pt-8 lg:pt-12  px-5 sm:px-8 lg:px-10 bg-[#3269BB] content-center">
        {/* LEFT: Heading  */}
        <div className="relative z-10 flex flex-col items-center justify-center ">
          <h2 className="text-[#FFF8DD] text-3xl  lg:text-[60px] font-normal text-center mb-6 leading-[120%] lg:leading-[60px] tracking-[1px]">
            Need a customized solution?
          </h2>

          <Image
            src="/ring.png"
            height={390}
            width={460}
            alt="blue ring"
            className=" object-contain h-auto w-[460px]"
            style={{ filter: "drop-shadow(0 0 24px rgba(160,160,255,0.5))" }}
          />
        </div>

        {/* RIGHT: Feature list */}
        <div className="relative z-10 flex flex-col justify-center">
          <ul className="space-y-4">
            {features.map((item, i) => (
              <li key={i} className="flex items-center gap-3">
                {/* Blue circle checkmark */}
                <span className="rounded-full bg-[#FFF8DD] p-1 flex items-center justify-center">
                  <Check className=" text-[#3269BB] size-[0.5rem] lg:size-[0.6rem]" />
                </span>
                <span
                  className="text-[#FFF8DD] text-[12px] lg:text-sm leading-relaxed"
                  style={{ opacity: 0.92 }}
                >
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
