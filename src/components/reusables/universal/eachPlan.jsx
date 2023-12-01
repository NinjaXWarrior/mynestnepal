import { poppinsfont } from "@/components/font/poppins";
import Link from "next/link";

function EachPlan({
  children,
  bgColor,
  productTitle,
  productMoto,
  price,
  viewMoreLink,
  buyLink,
  duration,
  buttonName,
  savings,
  renews,
}) {
  return (
    <>
      <div
        className={`md:mb-8 mx-3 md:mx-5 flex flex-col border border-blue-950 rounded-[24px] w-auto hover:scale-[1.03] transition-all duration-500 ease-in-out`}
      >
        <span className="px-5 md:px-10 pt-6 text-start font-extrabold text-[18px]">
          {productTitle}
        </span>
        <div
          className={`px-5 md:px-10 ${bgColor} flex flex-col items-start w-full pt-3 h-full rounded-[24px]`}
        >
          <div className="hidden md:block">{productMoto}</div>
          <div className="flex flex-col items-start mt-3">
            <p className="text-5xl font-bold font-['source_serif_pro'] gap-3">
              <span className="text-lg">रू.</span>
              {price}

              <span className="text-xl font-[Poppins] font-normal">
                {" "}
                /{duration}
              </span>
            </p>
            <p
              className={
                "mt-2 mb-2 text-red-500 text-sm w-fit font-[500] " + poppinsfont
              }
            >
              {savings ? savings : "with a 3-yr term (70% savings)"}
            </p>
            <p className="text-xs mb-2 pb-2 font-normal text-gray-500">
              {renews ? renews : "Renews at same price"}
            </p>
          </div>
          <Link
            href={buyLink}
            className={
              "text-center hover:scale-105 transition duration-500 w-full rounded-lg py-3 bg-[#212121] text-white font-[500] text-[14px] " +
              poppinsfont
            }
          >
            {buttonName ? buttonName : "Add to cart"}
          </Link>

          <div className="w-full mt-4 flex flex-col">
            <div>{children}</div>
          </div>
        </div>
        {viewMoreLink ? (
          <Link href={viewMoreLink} className="mt-auto w-full">
            <div className="mt-8 lg:mt-15 flex justify-center py-5 px-10 rounded-b-[24px] bg-[#D0DDFF]">
              <div className="flex gap-1 items-center">
                <span className={"text-[13px] font-[500] " + poppinsfont}>
                  View all features
                </span>
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6 9L12 15L18 9"
                    stroke="#000000"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  ></path>
                </svg>
              </div>
            </div>
          </Link>
        ) : (
          <div className="mt-8"></div>
        )}
      </div>
    </>
  );
}

export default EachPlan;
