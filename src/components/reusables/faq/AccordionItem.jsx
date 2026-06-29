import { ChevronDown, ChevronUp } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const AccordionItem = ({ item, isOpen, isDesktop, activeBarColor, textColor, imageBg, rowRef, contentRef, onClick }) => (
  <div onClick={onClick} className="py-3 md:pb-8 cursor-pointer transition-all duration-500 first:pt-0">
    <div
      className="flex items-stretch gap-5 md:pl-4"
      style={{ borderLeft: isDesktop && isOpen ? `4px solid ${activeBarColor}` : "4px solid transparent" }}
    >
      <div className="flex-1" ref={rowRef}>
        <button className="flex justify-between items-center w-full focus:outline-none" aria-expanded={isOpen}>
          <h3 className={cn("text-[16px] lg:text-[20px] leading-[120%] text-left font-semibold tracking-tight", textColor)}>
            {item.title}
          </h3>
          <span className="ml-4 shrink-0">
            {isOpen ? <ChevronUp size={22} /> : <ChevronDown size={22} />}
          </span>
        </button>

        <div
          ref={contentRef}
          className={cn(
            "overflow-hidden transition-all duration-500 ease-in-out lg:transition-none",
            !isDesktop && (isOpen ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0")
          )}
          style={isDesktop ? { display: "none", height: 0, opacity: 0 } : undefined}
        >
          <p className={cn("mt-4 text-[14px] md:text-base leading-[150%] max-w-xl pr-5 opacity-80", textColor)}>
            {item.content}
          </p>

          {!isDesktop && isOpen && (
            <div className={cn("mt-6 w-full rounded-xl overflow-hidden shadow-sm transition-all duration-500 ease-in-out", imageBg)}>
              <div className="relative w-full h-52 sm:h-72">
                <Image src={item.image} alt={item.title} fill className="object-cover object-left" sizes="100vw" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  </div>
);

export default AccordionItem;
