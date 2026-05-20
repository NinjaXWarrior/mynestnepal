import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import { cn } from "@/lib/utils";
import Link from "next/link";

function EachPlans({
  productTitle,
  productMoto,
  featured,
  offer,
  price,
  billingCycle,
  buyLink,
  duration,
  buttonName,
  savings,
  children,
  height,
}) {
  return (
    <>
      <div
        className={
          `md:mb-8 mx-3 flex flex-col items-start ${height} justify-start w-auto transition-all duration-500 ease-in-out h-full bg-white rounded-2xl relative overflow-hidden ` +
          poppinsfont
        }
      >
        <div
          className={`px-5 pb-5 flex flex-col items-start w-full rounded-[4px] bg-[#F4F6FF]`}
        >
          {featured && (
            <div
              className={cn(
                "absolute top-4 right-4 bg-red-600 px-3 py-1.5 text-xs text-white rounded-full",
                dmsansfont
              )}
            >
              Most Popular
            </div>
          )}
          <div
            className={
              `px-5 mt-8 py-1 font-semibold text-black text-lg leading-[21px] text-center w-full ` +
              poppinsfont
            }
          >
            {productTitle}
          </div>
          <div className="flex items-center justify-center mb-3 w-full mt-5">
            <div className={`text-5xl font-bold ` + poppinsfont}>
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
                  <s>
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
                  </s>
                )}
              </span>
            </div>

            <span className={"text-lg font-medium text-[#707070] " + dmsansfont}>
              /{duration}
            </span>
          </div>
          <div className="flex items-center justify-center w-full">
            <span
              className={
                "text-[#242424] font-medium text-sm px-2 py-0.5 " + dmsansfont
              }
            >
              {savings}
            </span>
          </div>
          <div
            className={
              "text-[14.5px] py-3 text-[#939393] font-light leading-6 text-center " +
              dmsansfont
            }
          >
            {productMoto}
          </div>
          <Link
            href={buyLink}
            className="py-2 border-2 px-12 text-center mt-1 hover:shadow-lg bg-red-600 text-white hover:text-white hover:bg-red-500 hover:border-red-500 border-red-600 rounded-xl transition-all duration-300 ease-in-out w-full"
          >
            <div className={"font-semibold " + dmsansfont}>{buttonName}</div>
          </Link>
        </div>
        <div
          className={`px-5 pb-5 flex flex-col items-start w-full h-full rounded-[4px] `}
        >
          <div className="w-full mt-2 flex flex-col">{children}</div>
        </div>
      </div>
    </>
  );
}

export default EachPlans;
