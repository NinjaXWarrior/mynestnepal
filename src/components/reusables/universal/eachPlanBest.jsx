import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import Link from "next/link";

function EachPlanBest({
  offer,
  renewOption,
  children,
  bgColor,
  productTitle,
  productMoto,
  price,
  billingCycle,
  viewMoreLink,
  buyLink,
  duration,
  savings,
  renews,
}) {
  const currentDate = new Date();

  const dateAfter1Month = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    currentDate.getDate()
  );

  const dateAfter6Months = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 6,
    currentDate.getDate()
  );

  const dateAfter1Year = new Date(
    currentDate.getFullYear() + 1,
    currentDate.getMonth(),
    currentDate.getDate()
  );

  const dateAfter2Years = new Date(
    currentDate.getFullYear() + 2,
    currentDate.getMonth(),
    currentDate.getDate()
  );

  const dateAfter3Years = new Date(
    currentDate.getFullYear() + 3,
    currentDate.getMonth(),
    currentDate.getDate()
  );

  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  return (
    <div className="relative hover:scale-[1.03] transition-all duration-500 ease-in-out">
      <div
        class={`md:mb-8 mx-3 md:mx-5 flex ${bgColor} flex-col rounded-[4px] text-white shadow-lg relative z-10`}
      >
        <h3 class="px-5 md:px-10 pt-6 relative text-start font-[700] text-[18px]">
          {productTitle}
        </h3>
        <div
          class={`px-5 md:px-10 ${bgColor} rounded-[4px] flex flex-col items-start w-full pt-3 h-full`}
        >
          <div class="hidden md:block font-[300]">{productMoto}</div>
          <div class="flex flex-col items-start mt-3">
            <p class="text-5xl font-bold gap-3">
              <span class="text-lg">रू.</span>
              {offer && offer === "active" ? (
                <>
                  {price && !isNaN(price)
                    ? parseInt(
                        billingCycle === "monthly"
                          ? parseInt(price) - parseInt(price) * 0.1
                          : billingCycle === "semiannually"
                          ? (parseInt(price) - parseInt(price) * 0.1) / 6
                          : billingCycle === "annually"
                          ? (parseInt(price) - parseInt(price) * 0.1) / 12
                          : billingCycle === "biennially"
                          ? (parseInt(price) - parseInt(price) * 0.1) / 24
                          : billingCycle === "triennially"
                          ? (parseInt(price) - parseInt(price) * 0.1) / 36
                          : parseInt(price) - parseInt(price) * 0.1
                      )
                    : price}
                </>
              ) : (
                <>
                  {price && !isNaN(price)
                    ? parseInt(
                        billingCycle === "monthly"
                          ? parseInt(price)
                          : billingCycle === "semiannually"
                          ? parseInt(price) / 6
                          : billingCycle === "annually"
                          ? parseInt(price) / 12
                          : billingCycle === "biennially"
                          ? parseInt(price) / 24
                          : billingCycle === "triennially"
                          ? parseInt(price) / 36
                          : parseInt(price)
                      )
                    : price}
                </>
              )}
              <s className="ps-1 text-2xl">
                {offer && offer === "active" && (
                  <>
                    {price && !isNaN(price)
                      ? parseInt(
                          billingCycle === "monthly"
                            ? parseInt(price)
                            : billingCycle === "semiannually"
                            ? parseInt(price) / 6
                            : billingCycle === "annually"
                            ? parseInt(price) / 12
                            : billingCycle === "biennially"
                            ? parseInt(price) / 24
                            : billingCycle === "triennially"
                            ? parseInt(price) / 36
                            : parseInt(price)
                        )
                      : price}
                  </>
                )}
              </s>
              <span class={"text-lg font-[300] " + poppinsfont}>
                /{duration}
              </span>
            </p>
            <p
              class={
                "mt-2 mb-2 font-medium text-green-400 text-sm px-1 w-fit " +
                poppinsfont
              }
            >
              {savings ? savings : " "}
            </p>
            <p class="text-xs mb-2 pb-2 font-normal text-white">
              {renews
                ? renews
                : `You pay Rs.${
                    billingCycle === "monthly"
                      ? offer && offer === "active"
                        ? parseInt(price) - parseInt(price) * 0.1
                        : parseInt(price)
                      : billingCycle === "annually"
                      ? offer && offer === "active"
                        ? parseInt(price) - parseInt(price) * 0.1
                        : parseInt(price)
                      : offer && offer === "active"
                      ? parseInt(price) - parseInt(price) * 0.1
                      : parseInt(price)
                  } today. Renews at ${
                    offer && offer === "active"
                      ? "different"
                      : renewOption
                      ? renewOption
                      : "same"
                  } price on ${
                    billingCycle === "monthly"
                      ? dateAfter1Month.getDate()
                      : billingCycle === "semiannually"
                      ? dateAfter6Months.getDate()
                      : billingCycle === "annually"
                      ? dateAfter1Year.getDate()
                      : billingCycle === "biennially"
                      ? dateAfter2Years.getDate()
                      : dateAfter3Years.getDate()
                  } ${
                    billingCycle === "monthly"
                      ? months[dateAfter1Month.getMonth()]
                      : billingCycle === "semiannually"
                      ? months[dateAfter6Months.getMonth()]
                      : billingCycle === "annually"
                      ? months[dateAfter1Year.getMonth()]
                      : billingCycle === "biennially"
                      ? months[dateAfter2Years.getMonth()]
                      : months[dateAfter3Years.getMonth()]
                  }, ${
                    billingCycle === "monthly"
                      ? dateAfter1Month.getFullYear()
                      : billingCycle === "semiannually"
                      ? dateAfter6Months.getFullYear()
                      : billingCycle === "annually"
                      ? dateAfter1Year.getFullYear()
                      : billingCycle === "biennially"
                      ? dateAfter2Years.getFullYear()
                      : dateAfter3Years.getFullYear()
                  }.`}
            </p>
          </div>
          <Link
            href={buyLink}
            class={
              "text-center hover:scale-105 transition duration-500 w-full rounded-[2px] py-3 bg-white text-black text-[14px] font-[500] " +
              poppinsfont
            }
          >
            Add to cart
          </Link>

          <div class="w-full mt-4 space-y-8 flex flex-col">
            <div className={"font-[300] " + poppinsfont}>{children}</div>
          </div>
        </div>
        {viewMoreLink ? (
          <Link href={viewMoreLink} class="mt-auto w-full">
            <div class="mt-8 lg:mt-15 flex justify-center py-5 px-10 text-black rounded-b-[4px] bg-[#D0DDFF]">
              <div class="flex gap-1 items-center">
                <span class={"text-[13px] font-[500] " + poppinsfont}>
                  View All Features
                </span>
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
        ) : (
          <div className="mt-8"></div>
        )}
      </div>
      <div className="absolute right-7 top-[0.45rem] font-[600] text-[15px] z-30 text-white">
        Best Selling
      </div>
      <Image
        src="/images/home/plan1.png"
        width={125}
        height={125}
        className="absolute right-3 top-0 z-20"
        alt="best selling"
      />
      <Image
        src="/images/home/plan2.png"
        width={30}
        height={30}
        className="absolute right-3 top-3 z-0"
        alt="sphere"
      />
    </div>
  );
}

export default EachPlanBest;
