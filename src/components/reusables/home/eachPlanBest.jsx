import Link from "next/link";

function EachPlanBest({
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
      <div class={`mb-8 mx-5 ${bgColor} flex flex-col border-2 rounded-lg  `}>
        <div class="w-full flex relative -mb-6 -top-[0.925rem] justify-center ">
          <img class="badge-element" src="/images/home/Badge.svg" alt="" />
        </div>
        <span class="px-5 py-5 relative -top-[] text-center font-extrabold text-[18px]">
          {productTitle}
        </span>
        <div class="md:hover:scale-[1.02] hover:shadow-2xl transition duration-300 hover:border-2 px-5 bg-white rounded-lg flex flex-col items-center w-full pt-8 h-full">
          <div class="">{productMoto}</div>
          <div class="flex flex-col items-center">
            <p class="text-5xl font-bold font-['source_serif_pro'] gap-3">
              <span class="text-lg">रू.</span>
              {price}

              <span class="text-xl font-[Poppins] font-normal"> /mo</span>
            </p>
            <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
              With a 3-yr term (70% savings)
            </p>
            <p class="text-xs mb-2 pb-5 font-normal text-gray-500">
              Renews at same price
            </p>
          </div>
          <Link
            href={buyLink}
            class="text-center hover:scale-105 transition duration-500 w-full rounded-lg py-4 bg-[#1D4191] text-white"
          >
            Buy Now
          </Link>

          <div class="w-full px-5 mt-8 space-y-8 flex flex-col">
            <div>{children}</div>
          </div>
          <Link href={viewMoreLink} class="mt-auto">
            <div class="mt-8 lg:mt-15 flex justify-center py-5 px-10 rounded-t-lg bg-[#63C9FA] hover:scale-105 transition duration-500">
              <div class="flex gap-1 items-center">
                <span class="text-[12px] font-semibold">View All Features</span>
                <svg
                  class="h-4 w-4"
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

export default EachPlanBest;
