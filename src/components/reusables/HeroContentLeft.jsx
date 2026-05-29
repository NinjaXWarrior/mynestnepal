// components/HeroContent.jsx
import Link from "next/link";

export default function HeroContentLeft({
  badge,
  h1,
  h1Color = "text-gray-900",
  h1Size = "text-3xl sm:text-4xl md:text-5xl lg:text-[44px] xl:text-[48px]", // Scaled down for mobile, original at xl+
  description,
  descColor = "text-gray-500",
  descSize = "text-sm sm:text-base md:text-lg", // Responsive text scaling
  features = [],
  pricing,
  primaryBtn,
  secondaryBtn,
}) {
  return (
    <div className="flex flex-col my-2 sm:my-3 md:my-4 lg:my-6 xl:my-4">
      {badge?.show && (
        <span
          className={`inline-flex items-center w-fit px-3 py-0.5 sm:px-4 sm:py-1 rounded-full text-xs sm:text-sm font-semibold tracking-wide mb-2 md:mb-3 lg:mb-4 ${badge.className}`}
        >
          {badge.text}
        </span>
      )}

      <h1 className={`font-semibold! mb-3 md:mb-4 ${h1Color} ${h1Size}`}>
        {h1}
      </h1>

      <p
        className={`leading-tight mb-3 md:mb-4 lg:mb-6 max-w-xl ${descColor} ${descSize}`}
      >
        {description}
      </p>

      {features.length > 0 && (
        <ul className="flex flex-col gap-2 md:gap-3 mb-4 md:mb-6">
          {features.map((f, i) => (
            <li
              key={i}
              className="flex items-center gap-1.5 md:gap-2 text-sm md:text-base text-gray-600"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-3.5 h-3.5 md:w-4 md:h-4 shrink-0"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M8 16C10.1217 16 12.1566 15.1571 13.6569 13.6569C15.1571 12.1566 16 10.1217 16 8C16 5.87827 15.1571 3.84344 13.6569 2.34315C12.1566 0.842855 10.1217 0 8 0C5.87827 0 3.84344 0.842855 2.34315 2.34315C0.842855 3.84344 0 5.87827 0 8C0 10.1217 0.842855 12.1566 2.34315 13.6569C3.44 15.1571 5.87827 16 8 16ZM11.707 6.707C11.8892 6.5184 11.99 6.2658 11.9877 6.0036C11.9854 5.7414 11.8802 5.49059 11.6948 5.30518C11.5094 5.11977 11.2586 5.0146 10.9964 5.01233C10.7342 5.01005 10.4816 5.11084 10.293 5.293L7 8.586L5.707 7.293C5.5184 7.11084 5.2658 7.01005 5.0036 7.01233C4.7414 7.0146 4.49059 7.11977 4.30518 7.30518C4.11977 7.49059 4.0146 7.7414 4.01233 8.0036C4.01005 8.2658 4.11084 8.5184 4.293 8.707L6.293 10.707C6.48053 10.8945 6.73484 10.9998 7 10.9998C7.26516 10.9998 7.51947 10.8945 7.707 10.707L11.707 6.707Z"
                  fill="#262626"
                />
              </svg>
              {f}
            </li>
          ))}
        </ul>
      )}

      {pricing?.show && (
        <div className="flex items-center gap-3 md:gap-4 flex-wrap mb-4 md:mb-6">
          <span
            className={`text-sm md:text-base font-medium ${pricing.labelColor}`}
          >
            {pricing.label}
          </span>
          <div className="relative flex items-baseline gap-1 md:gap-1.5">
            {pricing.discount?.show && (
              <span
                className={`absolute -top-3 sm:-top-3.5 right-10 md:right-12 text-[10px] sm:text-[12px] font-bold px-1.5 py-0.5 rounded-full z-10 whitespace-nowrap ${pricing.discount.className}`}
              >
                {pricing.discount.text}
              </span>
            )}
            <span
              className={`text-3xl sm:text-4xl md:text-5xl font-extrabold leading-none ${pricing.priceColor}`}
            >
              {pricing.price}
            </span>
            <span
              className={`flex items-center gap-1 md:gap-2 text-xs md:text-sm leading-tight ${pricing.labelColor}`}
            >
              <span>/{pricing.cycle}</span>
              <span>{pricing.duration}</span>
            </span>
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-3 md:gap-4 items-center mb-5 md:mb-6 lg:mb-8">
        {primaryBtn?.show && (
          <Link
            href={primaryBtn.href}
            className={`inline-flex items-center justify-center font-semibold text-xs sm:text-sm md:text-base px-4 py-2 md:px-5 md:py-2.5 rounded-md ${primaryBtn.className}`}
          >
            {primaryBtn.text}
          </Link>
        )}
        {secondaryBtn?.show && (
          <Link
            href={secondaryBtn.href}
            className={`inline-flex items-center justify-center font-semibold text-xs sm:text-sm md:text-base gap-1.5 md:gap-2 px-4 py-2 md:px-5 md:py-2.5 rounded-md ${secondaryBtn.className}`}
          >
            {secondaryBtn.text}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-move-up-right w-3.5 h-3.5 md:w-4 md:h-4"
            >
              <path d="M13 5H19V11" />
              <path d="M19 5L5 19" />
            </svg>
          </Link>
        )}
      </div>
    </div>
  );
}
