import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

// ─── ComparisonHeader ────────────────────────────────────────────────────────
export const ComparisonHeader = ({
  title = "Detailed tech specs for all your plans !",
}) => {
  return (
    <div className="w-full flex justify-center flex-col pt-4">
      <h2 className="text-start font-bold text-[22px] sm:text-3xl md:text-4xl mt-3 text-[#242424] sm:leading-[44px] md:leading-[72px] max-w-[1200px]">
        {title}
      </h2>
    </div>
  );
};

// ─── ComparisonSection ───────────────────────────────────────────────────────
/**
 * Props:
 *  - plans: Array of plan objects (see shape below)
 *  - features: string[]           – feature row labels
 *  - billingCycle: string         – "monthly" | "annually" | "triennially"
 *  - currencySymbol: string       – e.g. "रू." (defaults to "रू.")
 *  - savingsMap: Record<string, string>  – billingCycle → savings label, e.g. { annually: "50%", triennially: "70%" }
 *  - termLabelMap: Record<string, string> – billingCycle → term label
 *  - renewalDateString: string    – pre-formatted renewal date string (passed in from parent)
 *  - headerTitle: string          – optional custom heading
 *  - colsOnMobile: number         – how many plan cols to show on mobile (default: 1)
 *  - colsOnDesktop: number        – how many plan cols to show on desktop (default: 3)
 *  - buttonLabel: string          – CTA button text (default: "Select Plan")
 *  - buttonClassName: string      – extra classes for the CTA button
 *
 * Plan shape:
 * {
 *   planName: string,
 *   price: { monthly: number, annually: number, triennially: number },
 *   planLink: string,
 *   features: string[],  // values aligned to the `features` prop array
 * }
 */
const ComparisonSection = ({
  plans = [],
  features = [],
  billingCycle = "annually",
  currencySymbol = "रू.",
  savingsMap = { monthly: "nothing", annually: "50%", triennially: "70%" },
  termLabelMap = {
    monthly: "monthly",
    annually: "1 Year",
    triennially: "3 Year",
  },
  renewalDateString = "",
  headerTitle,
  colsOnMobile = 1,
  colsOnDesktop = 3,
  buttonLabel = "Select Plan",
  buttonClassName = "",
  bgColor = "",
}) => {
  const [indexState, setIndexState] = useState({
    initialIndex: 0,
    finalIndex: colsOnDesktop,
  });

  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth <= 768) {
      setIndexState({ initialIndex: 0, finalIndex: colsOnMobile });
    }
  }, [colsOnMobile]);

  const visiblePlans = plans.slice(
    indexState.initialIndex,
    indexState.finalIndex,
  );

  const divisor =
    billingCycle === "monthly" ? 1 : billingCycle === "annually" ? 12 : 36;

  const gridCols =
    colsOnDesktop === 1
      ? "lg:grid-cols-2"
      : colsOnDesktop === 2
        ? "lg:grid-cols-3"
        : colsOnDesktop === 3
          ? "lg:grid-cols-4"
          : "lg:grid-cols-5";

  return (
    <section className={`${bgColor}`}>
      <div className="container pb-10">
        <ComparisonHeader title={headerTitle} />

        <div className="mt-16 flex flex-col">
          {/* ── Header row: nav + plan cards ── */}
          <div className={`grid grid-cols-2 ${gridCols} lg:gap-10`}>
            {/* Navigation */}
            <div className="flex flex-col">
              <span className="text-[#707070] text-[18px]">Plan</span>
              <div className="flex items-center justify-start gap-4 mt-3">
                <button
                  onClick={() =>
                    setIndexState({
                      initialIndex: indexState.initialIndex - 1,
                      finalIndex: indexState.finalIndex - 1,
                    })
                  }
                  disabled={indexState.initialIndex === 0}
                  className="px-2 py-2 border-[#242424] disabled:border-[#888888] border-[2.5px] disabled:border-2 rounded-md w-fit"
                >
                  <ArrowLeft
                    size={24}
                    strokeWidth={indexState.initialIndex === 0 ? 2 : 2.5}
                    color={
                      indexState.initialIndex === 0 ? "#888888" : "#242424"
                    }
                  />
                </button>
                <button
                  onClick={() =>
                    setIndexState({
                      initialIndex: indexState.initialIndex + 1,
                      finalIndex: indexState.finalIndex + 1,
                    })
                  }
                  disabled={indexState.finalIndex === plans.length}
                  className="px-2 py-2 border-[#242424] disabled:border-[#888888] border-[2.5px] disabled:border-2 rounded-md w-fit"
                >
                  <ArrowRight
                    size={24}
                    strokeWidth={
                      indexState.finalIndex === plans.length ? 2 : 2.5
                    }
                    color={
                      indexState.finalIndex === plans.length
                        ? "#888888"
                        : "#242424"
                    }
                  />
                </button>
              </div>
            </div>

            {/* Plan cards */}
            {visiblePlans.map((plan, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-start"
              >
                <div className="flex flex-col items-start justify-center">
                  <span className="text-[#707070] text-[18px] font-normal">
                    {plan.planName}
                  </span>

                  <div className="mt-2">
                    <p className="text-5xl font-bold gap-3 text-[#242424]">
                      <span className="text-lg">{currencySymbol}</span>
                      {Math.ceil((plan.price[billingCycle] ?? 0) / divisor)}
                      <span className="text-lg font-[300]">/mo</span>
                    </p>
                  </div>

                  <div className="mt-4 bg-[#BBFFAA] px-2 py-1">
                    <span className="text-[#00A871] font-medium text-[14px]">
                      save {savingsMap[billingCycle] ?? "nothing"} with{" "}
                      {termLabelMap[billingCycle] ?? billingCycle} Term
                    </span>
                  </div>

                  {renewalDateString && (
                    <p className="text-[14px] font-normal text-[#707070] mt-4">
                      {`You pay ${currencySymbol}${plan.price[billingCycle]} today. Renews at same price on ${renewalDateString}.`}
                    </p>
                  )}

                  <a
                    href={plan.planLink}
                    className={`mt-4 inline-block px-5 py-2 border-2 rounded text-sm font-medium transition-colors w-full mx-auto text-center
                      text-[#311F10] border-[#311F10] hover:bg-[#311F10] hover:text-white
                      ${buttonClassName}`}
                  >
                    {buttonLabel}
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="w-full border-b-2 pt-6 text-gray-300/80" />

          {/* ── Features label ── */}
          <div className="w-full bg-[#F3F4F6] py-3 px-4 mt-6">
            <span className="text-black text-[18px]">Features</span>
          </div>

          {/* ── Feature rows ── */}
          <div className="w-full gap-5 divide-y divide-[#e5e7eb] text-[#242424] text-[16px] max-h-[480px] rounded-sm overflow-y-scroll">
            {features.map((feature, featureIndex) => (
              <div
                key={featureIndex}
                className={`grid grid-cols-2 ${gridCols} px-4 py-3.5 bg-white`}
              >
                <div>{feature}</div>
                {visiblePlans.map((plan, planIndex) => (
                  <div
                    key={planIndex}
                    className="w-full text-center font-medium"
                  >
                    {plan.features[featureIndex]}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComparisonSection;
