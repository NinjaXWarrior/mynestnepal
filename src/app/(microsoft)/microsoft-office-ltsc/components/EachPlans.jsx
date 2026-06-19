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

  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  const getMonthlyPrice = () => {
    if (!price || isNaN(price)) return price;
    const p = parseInt(price);
    const discount = offer === "active" ? 0.9 : 1;
    switch (billingCycle) {
      case "monthly":      return parseInt(p * discount);
      case "semiannually": return parseInt((p * discount) / 6);
      case "annually":     return parseInt((p * discount) / 12);
      case "biennially":   return parseInt((p * discount) / 24);
      case "triennially":  return parseInt((p * discount) / 36);
      default:             return parseInt(p * discount);
    }
  };

  const getOriginalMonthlyPrice = () => {
    if (!price || isNaN(price)) return price;
    const p = parseInt(price);
    switch (billingCycle) {
      case "monthly":      return p;
      case "semiannually": return parseInt(p / 6);
      case "annually":     return parseInt(p / 12);
      case "biennially":   return parseInt(p / 24);
      case "triennially":  return parseInt(p / 36);
      default:             return p;
    }
  };

  const getTotalPrice = () => {
    if (!price || isNaN(price)) return price;
    const p = parseInt(price);
    return offer === "active" ? parseInt(p * 0.9) : p;
  };

  const getRenewDate = () => {
    let d;
    switch (billingCycle) {
      case "monthly":      d = dateAfter1Month;  break;
      case "semiannually": d = dateAfter6Months; break;
      case "annually":     d = dateAfter1Year;   break;
      case "biennially":   d = dateAfter2Years;  break;
      default:             d = dateAfter3Years;
    }
    return `${d.getDate()} ${months[d.getMonth()]}, ${d.getFullYear()}`;
  };

  return (
    <>
      <div
        className={`${border} md:mb-8 flex flex-col w-full min-w-0 ${height} transition-all duration-500 ease-in-out h-full`}
      >
        {/* Title + savings badge */}
        <div className="px-5 mt-4 py-1 flex justify-between items-start gap-2 w-full min-w-0">
          <span className="font-semibold text-black text-xl leading-[21px] min-w-0 break-words">
            {productTitle}
          </span>
          <span className="bg-[#E6F4EA] text-[#217B40] font-medium text-sm px-2 py-0.5 rounded-full whitespace-nowrap flex-shrink-0">
            {savings}
          </span>
        </div>

        <div className="px-5 pb-5 flex flex-col items-start w-full min-w-0 h-full rounded-[4px]">
          {/* Tagline */}
          <div className="text-[14px] pt-3 pb-1 text-[#393939] leading-6">
            {productMoto}
          </div>

          <div className="flex flex-col items-start w-full min-w-0 pb-2">

            {/* Price row — two lines: big price | total today on second line */}
            <div className="w-full min-w-0 mb-3">
              {/* Line 1: Rs.XXX /user/mo */}
              <div className="flex items-end gap-1 flex-wrap min-w-0">
                <div className="text-[30px] font-semibold leading-tight flex-shrink-0">
                  <span className="text-lg">Rs.</span>
                  {getMonthlyPrice()}
                  {offer === "active" && (
                    <span className="ps-1 text-2xl">
                      <s>{getOriginalMonthlyPrice()}</s>
                    </span>
                  )}
                </div>
                <span className="text-[#5F6368] pb-1.5 text-sm font-normal leading-[22px] tracking-[0.2px] flex-shrink-0">
                  /{duration}
                </span>
              </div>

              {/* Line 2: - Rs.XXXXX today. (separate line, won't push card wide) */}
              <p className="text-[#5F6368] text-sm font-normal leading-[22px] tracking-[0.2px] min-w-0 break-all">
                {`- Rs.${getTotalPrice()} today.`}
              </p>
            </div>

            {/* Buy button */}
            <Link
              href={buyLink}
              className={`py-2 border px-12 rounded-full text-center mt-1 hover:shadow-lg hover:opacity-90 transition-all duration-300 ease-in-out w-full ${
                featured
                  ? `${primaryColor} text-white border-0 ${activeBtn}`
                  : `bg-transparent ${inActiveBtn}`
              }`}
            >
              <div className="font-semibold">{buttonName}</div>
            </Link>

            {/* Renews notice */}
            <div className="text-[14px] bg-[#BBFFAA] mt-4 px-2 w-full">
              <div className="text-[#1D1D1D]">
                {renews ? (
                  <p>{renews}</p>
                ) : (
                  <p className="py-1.5">
                    {`Renews at ${
                      offer === "active"
                        ? "different"
                        : renewOption
                        ? renewOption
                        : "same"
                    } price on ${getRenewDate()}.`}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Feature list (children) */}
          <div className="w-full mt-2 flex flex-col min-w-0">{children}</div>
        </div>
      </div>
    </>
  );
}

export default EachPlans;