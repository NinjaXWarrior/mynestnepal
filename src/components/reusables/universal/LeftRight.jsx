import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import { MoveUpRight } from "lucide-react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

function LeftRight(props) {
  return (
    <section
      class="mx-auto container px-4 lg:px-8 flex lg:w-full my-24"
      style={props.style ? props.style : null}
    >
      <div class="flex flex-col lg:flex-row justify-around gap-6 items-center w-full">
        <div class="order-1 md:order-0 left-text lg:w-[50%] flex flex-col gap-5 justify-center items-center lg:items-start lg:me-10 xl:me-0">
          {props.subtitle && (
            <div
              className={"font-[600] text-[#1818B3] text-[20px] " + poppinsfont}
            >
              {props.subtitle}
            </div>
          )}
          <h3
            class={
              "title text-4xl md:text-5xl font-bold lg:text-left text-center !leading-[56px] " +
              poppinsfont
            }
          >
            {props.title}
          </h3>
          <div
            class={
              "des text-[17px] font-[400] lg:text-left text-center !leading-[32px] max-w-[650px] text-[#424B57] " +
              poppinsfont
            }
          >
            {props.des}
          </div>
          {props.points && (
            <div className="mt-4 pl-4">
              {props.points.map((point) => (
                <div className="mt-6 first:mt-0">
                  <ul>
                    <li
                      className={`list-disc list-outside text-gray-800 ${poppinsfont} max-w-[600px]`}
                      dangerouslySetInnerHTML={{ __html: point.point }}
                    ></li>
                  </ul>
                </div>
              ))}
            </div>
          )}
          <Link href={props.link}>
            <button
              class={
                "cta text-black border-black border-2 px-8 py-2 hover:scale-105 text-[16px] transition duration-500 flex mt-6 font-[500] items-center justify-center " +
                montserratfont
              }
            >
              <span>{props.buttonName}</span>
            </button>
          </Link>
        </div>
        <div class="order-0 md:order-1 right-image rounded-[2px] relative">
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
              className="absolute -left-2 md:-left-12 -bottom-2 md:bottom-20 rounded-[16px] bg-white z-2  xl:min-w-[160px] xl:min-h-[160px] lg:min-w-[140px] lg:min-h-[140px] min-w-[120px] min-h-[120px] flex items-center justify-center"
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
      </div>
    </section>
  );
}

export default LeftRight;
