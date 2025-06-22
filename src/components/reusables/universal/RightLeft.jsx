import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import Button from "../Button";

function RightLeft(props) {
  return (
    <section
      class="container flex lg:w-full my-24"
      style={props.style ? props.style : null}
    >
      <div class="flex flex-col lg:flex-row justify-around gap-6 lg:items-left items-center w-full">
        <div class="right-image rounded-[2px] relative">
          <Image
            width={700}
            height={700}
            src={props.image}
            class="rounded-[2px]"
            alt={props.alt}
            loading="lazy"
          />
          {props.iconsrc && (
            <div
              className="absolute -right-2 md:-right-12 -bottom-2 md:bottom-20 rounded-[16px] bg-white z-2 xl:min-w-[160px] xl:min-h-[160px] lg:min-w-[140px] lg:min-h-[140px] min-w-[120px] min-h-[120px] flex items-center justify-center"
              style={{ boxShadow: "15px 17px 49px 0px #0000001A" }}
            >
              <Image
                width={90}
                height={90}
                src={props.iconsrc}
                alt={props.alt}
              />
            </div>
          )}
        </div>
        <div class="mt-6 lg:mt-0 lg:ms-10 xl:ms-10 left-text lg:w-[50%] flex flex-col justify-center items-start">
          {props.subtitle && (
            <div
              className={cn(
                "font-[500] text-base sm:text-[18px] ps-0.5 text-left w-full text-[#2347EF]",
                poppinsfont,
                props.subtitleClass
              )}
              // style={{
              //   color: props.subtitleColor ? props.subtitleColor : "#2347EF",
              // }}
            >
              {props.subtitle}
            </div>
          )}
          <h3
            class={
              "title text-[22px] sm:text-4xl font-[700] sm:font-bold text-left sm:!leading-[44px] md:!leading-[52px] mt-2 " +
              poppinsfont
            }
          >
            {props.title}
          </h3>
          <div
            class={
              "des text-sm sm:text-base font-[400] text-left !leading-[28px] max-w-[650px] text-[#424B57] mt-3 sm:mt-5 " +
              poppinsfont
            }
          >
            {props.des}
          </div>
          {props.points && (
            <div className="text-[14px] sm:text-[16px] mt-8 pl-4">
              {props.points.map((point) => (
                <div className="mt-6 first:mt-0">
                  <ul>
                    <li
                      className={`list-disc list-outside text-gray-800 ${dmsansfont} max-w-[600px]`}
                      dangerouslySetInnerHTML={{ __html: point.point }}
                    ></li>
                  </ul>
                </div>
              ))}
            </div>
          )}
          {props.link && props.buttonName && (
            <div className="flex items-center justify-start w-full">
              {/* <Link href={props.link}>
                <button
                  role="button"
                  tabIndex={0}
                  aria-label={props.buttonName}
                  class={
                    "cta bg-[#2C77F4] text-white px-8 py-3 hover:scale-[1.03] text-[14.5px] rounded-md transition duration-500 flex mt-4 sm:mt-8 font-[500] items-center justify-center " +
                    montserratfont
                  }
                >
                  <span>{props.buttonName}</span>
                </button>
              </Link> */}
              <Button
                href={props.link}
                role="button"
                tabIndex={0}
                aria-label={props.buttonName}
                className="bg-[#2C77F4] text-white mt-4 sm:mt-8"
              >
                <span>{props.buttonName}</span>
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default RightLeft;
