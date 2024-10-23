import { poppinsfont } from "@/components/font/poppins";
import Link from "next/link";

function EachPlans({
  offer,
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
  planBg,
  planTitle,
  priceColor,
  border,
  billedTitle,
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
        className={
          ` border-[2px] ${border} md:mb-8 mx-3 flex flex-col rounded-[4px] w-auto hover:scale-[1.03] transition-all duration-500 ease-in-out ` +
          poppinsfont
        }
      >
        <div
          className={
            `${planBg} mx-5 mt-6 py-1 px-2 w-fit text-white rounded-[4px] text-[14px] leading-[21px] ` +
            poppinsfont
          }
        >
          {planTitle}
        </div>
        <h2
          className={
            "px-5 pt-4 pb-1 text-start font-semibold text-xl text-[#242424]" +
            poppinsfont
          }
        >
          {productTitle}
        </h2>
        <div
          className={`px-5 ${bgColor} flex flex-col items-start w-full h-full rounded-[4px] `}
        >
          <div className="text-sm text-[#707070] ">{productMoto}</div>
          <div className="flex flex-col items-start mt-3 bg-gradient-to-r from-[#1818B3]/20 to-[#ffffff]  w-full p-2">
            <div className="flex items-center gap-4">
              <div className={`text-5xl font-bold ${priceColor} `}>
                <span className="text-lg">Rs.</span>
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
                <span className="ps-1 text-2xl">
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
                </span>
              </div>

              <span
                className={
                  "text-[12px] font-[500] text-[#707070] " + poppinsfont
                }
              >
                per monthly <br /> billed {billedTitle}
              </span>
            </div>
          </div>

          <div className="w-full mt-2 flex flex-col">{children}</div>
        </div>

        <div className="w-full  flex justify-center items-center px-5 pb-5 pt-[30px]">
          <Link
            href={buyLink}
            className={
              "text-center hover:scale-105 transition duration-500 w-full rounded-[2px] py-3 bg-[#212121] text-white font-[500] text-[14px] " +
              poppinsfont
            }
          >
            {buttonName ? buttonName : "Add to cart"}
          </Link>
        </div>
      </div>
    </>
  );
}

export default EachPlans;
