import { poppinsfont } from "@/components/font/poppins";
import Link from "next/link";

function EachPlan({
  offer,
  renewOption,
  children,
  bgColor,
  productTitle,
  productMoto,
  price,
  viewMoreLink,
  billingCycle,
  buyLink,
  duration,
  buttonName,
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
    <>
      <div
        className={`md:mb-8 mx-3 md:mx-5 flex flex-col border border-blue-950 rounded-[4px] w-auto hover:scale-[1.03] transition-all duration-500 ease-in-out`}
      >
        <h3 className="px-5 md:px-10 pt-6 text-start font-[700] text-[18px] text-[#142D57]">
          {productTitle}
        </h3>
        <div
          className={`px-5 md:px-10 ${bgColor} flex flex-col items-start w-full pt-3 h-full rounded-[4px]`}
        >
          <div className="hidden md:block font-[300]">{productMoto}</div>
          <div className="flex flex-col items-start mt-3">
            <p className="text-5xl font-bold gap-3 text-[#142D57]">
              <span className="text-lg">रू.</span>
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
              <span className={"text-lg font-[300] " + poppinsfont}>
                /{duration}
              </span>
            </p>
            <p
              className={
                "mt-2 mb-2 text-red-500 text-sm w-fit font-[500] " + poppinsfont
              }
            >
              {savings ? savings : " "}
            </p>
            <p className="text-xs mb-2 pb-2 font-normal text-gray-500">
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
            className={
              "text-center hover:scale-105 transition duration-500 w-full rounded-[2px] py-3 bg-[#212121] text-white font-[500] text-[14px] " +
              poppinsfont
            }
          >
            {buttonName ? buttonName : "Add to cart"}
          </Link>

          <div className="w-full mt-4 flex flex-col">
            <div className={"font-[300] " + poppinsfont}>{children}</div>
          </div>
        </div>
        {viewMoreLink ? (
          <Link href={viewMoreLink} className="mt-auto w-full">
            <div className="mt-8 lg:mt-15 flex justify-center py-5 px-10 rounded-b-[4px] bg-[#D0DDFF]">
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
