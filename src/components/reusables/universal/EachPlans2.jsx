import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import { cn } from "@/lib/utils";
import Link from "next/link";

function EachPlans2({
  productTitle,
  productMoto,
  featured,
  themeColor,
  renewOption,
  offer,
  price,
  billingCycle,
  buyLink,
  duration,
  buttonName,
  savings,
  renews,
  children,
  border,
  height,
}) {
  const currentDate = new Date();

  const dateAfter1Month = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    currentDate.getDate(),
  );

  const dateAfter6Months = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 6,
    currentDate.getDate(),
  );

  const dateAfter1Year = new Date(
    currentDate.getFullYear() + 1,
    currentDate.getMonth(),
    currentDate.getDate(),
  );

  const dateAfter2Years = new Date(
    currentDate.getFullYear() + 2,
    currentDate.getMonth(),
    currentDate.getDate(),
  );

  const dateAfter3Years = new Date(
    currentDate.getFullYear() + 3,
    currentDate.getMonth(),
    currentDate.getDate(),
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

  const color = themeColor ?? "#007BFF";
  const borderColorValue = featured ? themeColor || "#007BFF" : "#e5e7eb";

  return (
    <>
      <section className={`relative my-10`}>
        {featured && (
          <div
            className={cn(
              "w-full uppercase font-bold rounded-t-2xl text-white text-sm px-6 pt-2 pb-6 text-center absolute left-1/2 -translate-x-1/2 z-0 -top-8",
              dmsansfont,
            )}
            style={{
              backgroundColor: color,
            }}
          >
            Most Popular
          </div>
        )}
        <div
          className={cn(
            "border-[2px] bg-white relative rounded-2xl md:mb-8 flex flex-col w-auto min-w-[330px] md:min-w-[350px] transition-all duration-500 ease-in-out h-full z-10",
            height,
            poppinsfont,
            border,
          )}
          style={{
            borderColor: borderColorValue,
          }}
        >
          <div
            className={
              `px-5 mt-8 py-1 w-fit font-semibold text-black text-lg leading-[21px] ` +
              dmsansfont
            }
          >
            {productTitle}
          </div>
          <div
            className={`px-5 pb-5 flex flex-col items-start w-full h-full rounded-[4px] `}
          >
            <div
              className={
                "text-[14.5px] py-3 text-[#393939] font-light leading-6 " +
                dmsansfont
              }
            >
              {productMoto}
            </div>
            <div className="flex flex-col items-start w-full py-2">
              <div className="flex items-end justify-start mb-3">
                <div className={`text-5xl font-bold ` + dmsansfont}>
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
                                  ? (parseInt(price) - parseInt(price) * 0.1) /
                                    12
                                  : billingCycle === "biennially"
                                    ? (parseInt(price) -
                                        parseInt(price) * 0.1) /
                                      24
                                    : billingCycle === "triennially"
                                      ? (parseInt(price) -
                                          parseInt(price) * 0.1) /
                                        36
                                      : parseInt(price) - parseInt(price) * 0.1,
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
                                      : parseInt(price),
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
                                        : parseInt(price),
                            )
                          : price}
                      </s>
                    )}
                  </span>
                </div>

                <span
                  className={"text-lg font-[500] text-[#707070] " + dmsansfont}
                >
                  /{duration}
                </span>
              </div>
              <div>
                <span
                  className={
                    "bg-[#ECFDF3] text-[#12B76A] border border-[#A6F4C5] font-medium text-sm px-2 py-0.5 " +
                    dmsansfont
                  }
                >
                  {savings}
                </span>
              </div>
              <div className={"mt-4 text-[12.5px] " + dmsansfont}>
                <div className="text-[#707070] ">
                  {renews ? (
                    <p>{renews}</p>
                  ) : (
                    <>
                      {/* <p>
                      {`You pay Rs.${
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
                      } today.`}
                    </p> */}
                      <p className="py-1.5">
                        {`Renews at ${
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
                    </>
                  )}
                </div>
              </div>
            </div>

            <Link
              href={buyLink}
              className={cn(
                "py-2 px-12 text-center mt-1 border w-full rounded-full transition-all duration-300 ease-in-out hover:shadow-lg hover:text-white! hover:bg-(--btn-color)",
                dmsansfont,
              )}
              style={{
                "--btn-color": color,
                color,
                borderColor: color,
              }}
            >
              <div className="font-light hover:text-white">
                {buttonName}
              </div>
            </Link>

            <div className="w-full mt-2 flex flex-col">{children}</div>
          </div>
        </div>
      </section>
    </>
  );
}

export default EachPlans2;
