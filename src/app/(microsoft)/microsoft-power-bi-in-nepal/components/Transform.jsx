import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import Button from "@/components/reusables/Button";
import Image from "next/image";
import Link from "next/link";

export default function Transform() {
  return (
    <div className="container flex flex-col items-center justify-center my-12">
      <div className="pb-4">
        <Image
          src={"/images/optimized/power-bi/transform.png"}
          alt="Transform Data"
          width={100}
          height={100}
        />
      </div>
      <h2
        className={
          "font-[700] text-[22px] md:text-[40px] sm:leading-[130%] text-[#303030] text-center " +
          montserratfont
        }
      >
        Transform Hidden Data Into Actionable Insights
      </h2>
      <p
        className={
          "font-[500] text-[14px] md:text-lg leading-[140%] text-[#202020] max-w-[837px] mx-auto py-4 text-center " +
          dmsansfont
        }
      >
        Flexible Power BI Pro and Premium options designed to grow with your
        team. Pay for what you need. When you need it.
      </p>

      {/* <Link
        href="#plans"
        className={
          "bg-gradient-to-r from-[#000000] to-[#6F4F10] text-white font-medium text-[14.5px] py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
          dmsansfont
        }
      >
        See Pricing Details
      </Link> */}
      <Button
        href="#plans"
        className="bg-gradient-to-r from-[#000000] to-[#6F4F10] text-white"
      >
        See Pricing Details
      </Button>
    </div>
  );
}
