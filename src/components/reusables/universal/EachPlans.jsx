import { dmsansfont } from "@/components/font/dmsans";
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
          ` border-[2px]  md:mb-8 flex flex-col rounded-sm w-auto hover:scale-[1.03] transition-all duration-500 ease-in-out ` +
          poppinsfont
        }
      >
        <div
          className={
            ` mx-4 mt-16 py-1 px-2 w-fit font-semibold text-black  text-lg leading-[21px] ` +
            dmsansfont
          }
        >
          {planTitle}
        </div>
        {/* <h2
          className={
            "px-5 pt-4 pb-1 text-start font-semibold text-xl text-[#242424]" +
            poppinsfont
          }
        >
          {productTitle}
        </h2> */}
        <div
          className={`px-5 ${bgColor} flex flex-col items-start w-full h-full rounded-[4px] `}
        >
          <div className={"text-sm py-3 text-[#393939] font-light" + dmsansfont}>{productMoto}</div>
          <div className="flex flex-col items-start mt-6 w-full p-2">
            <div className="flex items-center gap-4 mb-3">
              <div className={`text-5xl font-semibold `+ dmsansfont}>
                <span className="text-lg" >Rs.</span>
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
                  "text-lg font-[500] text-[#707070] " + dmsansfont
                }
              >/mo
              </span>
            </div>
            <div><span className={"bg-[#BBFFAA] text-[#242424] font-medium text-sm " + dmsansfont}>With a 3-yr term (50% savings)</span></div>
            <div className={"mt-4 text-xs " + dmsansfont}><p className="text-[#707070] ">You pay ₹ 10,764.00 today<br/>
            Renews Jan. 2026 for ₹ 599.00/mo (₹ 21,564.00 total)</p></div>
          </div>

          <div className=" py-2 border-2 px-12 text-center mr-2 hover:shadow-lg hover:text-white hover:bg-black transition-all duration-300 ease-in-out">
           <button className={" font-semibold " + dmsansfont}>
              Buy Now
            </button>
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
