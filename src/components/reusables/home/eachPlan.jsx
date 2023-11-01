import Link from "next/link";

function EachPlan({
  children,
  bgColor,
  productTitle,
  productMoto,
  price,
  viewMoreLink,
  buyLink,
}) {
  return (
    <>
      <div
        className={`mb-8 mx-5 ${bgColor} flex flex-col border-2 rounded-lg w-[90vw] lg:w-auto`}
      >
        <div className="h-[44px] w-full flex relative -mb-6 -top-[0.925rem] justify-center"></div>
        <span className="px-5 pt-5 pb-[25px] text-center font-extrabold text-[18px]">
          {productTitle}
        </span>
        <div className="md:hover:scale-[1.02] hover:shadow-2xl transition duration-300 hover:border-2 px-5 bg-white rounded-lg flex flex-col items-center w-full pt-8  h-full">
          <div className="">{productMoto}</div>
          <div className="flex flex-col items-center">
            <p className="text-5xl font-bold font-['source_serif_pro'] gap-3">
              <span className="text-lg">रू.</span>
              {price}

              <span className="text-xl font-[Poppins] font-normal"> /mo</span>
            </p>
            <p className="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
              With a 3-yr term (70% savings)
            </p>
            <p className="text-xs mb-2 pb-5 font-normal text-gray-500">
              Renews at same price
            </p>
          </div>
          <Link
            href={buyLink}
            className="text-center hover:scale-105 transition duration-500 w-full rounded-lg py-4 bg-[#1D4191] text-white"
          >
            Buy Now
          </Link>

          <div className="w-full px-5 mt-8 space-y-8 flex flex-col">
            <div>{children}</div>
          </div>
          <Link href={viewMoreLink} className="mt-auto">
            <div className="mt-8 lg:mt-15 flex justify-center py-5 px-10 rounded-t-lg bg-[#63C9FA] hover:scale-105 transition duration-500">
              <div className="flex gap-1 items-center">
                <span className="text-[12px] font-semibold">
                  View All Features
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
        </div>
      </div>
    </>
  );
}

export default EachPlan;
