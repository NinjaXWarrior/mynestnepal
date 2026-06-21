import Link from "next/link";

function EachPlans({
  productTitle,
  productMoto,
  featured,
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
  primaryColor = "",
  chevronColor = "border-[#2267ee]",
  activeBtn = " bg-gradient-to-r from-[#1A326D] to-[#045DC3] ",
  inActiveBtn = "border-[#DADCE0] text-[#045DC3]"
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
          ` ${border} md:mb-4 flex flex-col w-auto min-w-[330px] md:min-w-[330px] ${height} transition-all duration-500 ease-in-out h-full ` 
        }
      >
        {/* <div
          className={cn(
            `${primaryColor} w-full uppercase font-medium text-white text-[12.5px] px-4 py-2 text-center relative`,            featured ? "visible" : "invisible"
          )}
        >
          Recommended
          <div className={`w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-b-[20px] ${chevronColor} absolute right-[50%] left-[50%] -bottom-3 -translate-x-[50%] rotate-180`}></div>
        </div> */}
        <div
          className={
            `px-5 mt-4 py-1 flex justify-between items-center w-full font-semibold text-black  text-xl leading-[21px] `           }
        >
          {productTitle}

                 <span
                className={
                  "bg-[#E6F4EA] text-[#217B40] font-medium text-sm px-2 py-0.5 rounded-full "                 }
              >
                {savings}
              </span>
        </div>





        <div
          className={`px-5 pb-5 flex flex-col items-start w-full h-full rounded-[4px] `}
        >
          <div
            className={
              "text-[14px] pt-3 pb-1 text-[#393939]  leading-6 "             }
          >
            {productMoto}
          </div>

          
          <div className="flex flex-col items-start w-full pb-2">
            <div className="flex items-end flex-wrap justify-start mb-3">
              <div className={`text-[30px] font-semibold ` }>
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

              <span
                className={"text-[#5F6368] pb-1.5  text-sm font-normal leading-[22px] tracking-[0.2px] " }
              >
                /{duration}
              </span> 
              <span className="pb-1.5">&nbsp; &nbsp; - </span>
              <p className="text-[#5F6368] ml-2 pb-1.5  text-sm font-normal leading-[22px] tracking-[0.2px]">
                      {` Rs.${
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
                    </p>
            </div>



          <Link
            href={buyLink}
            className={`py-2 border px-12 rounded-full text-center mt-1 hover:shadow-lg  hover:opacity-90  transition-all duration-300 ease-in-out w-full ${featured ? `${primaryColor} text-white border-0 ${activeBtn} ` : `bg-transparent  ${inActiveBtn}`}`}
          >
            <div className={" font-semibold " }>{buttonName}</div>
          </Link>
           
            <div className={" text-[14px] bg-[#BBFFAA] mt-4 px-2 " }>
              <div className="text-[#1D1D1D] ">
                {renews ? (
                  <p>{renews}</p>
                ) : (
                  <>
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


          <div className="w-full mt-2 flex flex-col">{children}</div>
        </div>
      </div>
    </>
  );
}

export default EachPlans;
