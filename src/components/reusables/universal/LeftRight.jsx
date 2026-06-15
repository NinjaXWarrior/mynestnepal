import { cn } from "@/lib/utils";
import Image from "next/image";
import { CheckIcon } from "@/icons/CheckIcon";
import HoverButton from "@/components/ui/HoverButton";

function LeftRight(props) {
  return (
    <section
      className="container mx-auto px-4 my-12 overflow-hidden"
      style={props.style ? props.style : null}
    >
      <div className="flex flex-col lg:flex-row justify-around gap-8 lg:items-center w-full">
        
        {/* Text Container Column: Swaps visually on desktop viewports via lg:order execution */}
        <div className="order-2 lg:order-1 left-text w-full lg:w-[50%] flex flex-col justify-center items-start">
          {props.subtitle && (
            <div
              className={cn(
                "font-medium text-base sm:text-[18px] ps-0.5 text-left w-full text-[#2347EF]",
                props.subtitleClass,
              )}
            >
              {props.subtitle}
            </div>
          )}
          <h3 className="title text-[22px] text-[#0A1616] sm:text-3xl md:text-4xl font-bold text-left !leading-tight sm:!leading-[44px] md:!leading-[52px] mt-2 max-w-2xl">
            {props.title}
          </h3>
          <div className="des text-sm sm:text-base font-[400] text-left !leading-[28px] max-w-[650px] text-[#0A1616] mt-3 sm:mt-5">
            {props.des}
          </div>
          {props.points && (
            <div className="text-[14px] sm:text-[16px] mt-4">
              {props.points.map((point, index) => (
                <div key={index} className="mt-2 first:mt-0">
                  <ul>
                    <li className="flex gap-2 items-center text-[#0A1616] max-w-[600px]">
                      <CheckIcon iconColor={props.iconColor} />
                      {point.point}
                    </li>
                  </ul>
                </div>
              ))}
            </div>
          )}
          {props.link && props.buttonName && (
            <div className="flex items-center justify-start w-full">
              <HoverButton
                href={props.link}
                role="button"
                tabIndex={0}
                aria-label={props.buttonName}
                className={`${props.buttonBg || "bg-[#2C77F4]"} text-white mt-4 sm:mt-8`}
              >
                <div className="flex items-center justify-center gap-3">
                  <span>{props.buttonName}</span>
                  <span>{props?.buttonIcon}</span>
                </div>
              </HoverButton>
            </div>
          )}
        </div>

        {/* Media Container Column */}
        <div className={`order-1 lg:order-2 right-image relative w-full lg:w-[50%] max-w-[600px] ${props.imageContainerClass || ""} mx-auto lg:mx-0`}>
          {props.video ? (
            <video
              src={props.video}
              autoPlay
              muted
              playsInline
              className="rounded-2xl w-full h-auto shadow-sm"
            />
          ) : (
            <Image
              width={700}
              height={700}
              src={props.image}
              className="rounded-2xl w-full h-auto object-contain"
              alt={props.alt}
              loading="lazy"
            />
          )}

          {props.iconsrc && (
            <div
              className="absolute -left-2 md:-left-12 -bottom-2 md:bottom-20 rounded-[16px] bg-white z-10 xl:min-w-[160px] xl:min-h-[160px] lg:min-w-[140px] lg:min-h-[140px] min-w-[120px] min-h-[120px] flex items-center justify-center"
              style={{ boxShadow: "15px 17px 49px 0px #0000001A" }}
            >
              <Image
                width={90}
                height={90}
                src={props.iconsrc}
                alt={props.alt}
                className="w-auto h-auto max-w-[80px]"
              />
            </div>
          )}
        </div>

      </div>
    </section>
  );
}

export default LeftRight;