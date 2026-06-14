import Image from "next/image";
import Link from "next/link";

// ─────────────────────────────────────────────────────────────
// Default configuration — every key is optional / overridable
// ─────────────────────────────────────────────────────────────
const DEFAULT_PROPS = {
  // ── Layout ───────────────────────────────────────────────
  /**
   * "split"    → text left, image right  (default)
   * "reversed" → image left, text right
   * "centered" → content centered, image below
   */
  layout: "split",

  /** Number of grid columns for split/reversed layouts. */
  grids: 2,

  /** Grid span for the visual left column in split/reversed layouts. */
  leftSpan: 1,

  /** Grid span for the visual right column in split/reversed layouts. */
  rightSpan: 1,

  features: ["Seamless Onboarding", "99.9% Uptime Guarantee", "24/7 Expert Support"],

  /** Any Tailwind min-height class, e.g. "min-h-screen" | "min-h-[600px]" */
  minHeight: "",

  /** Tailwind bg class for the section wrapper */
  bgClass: "bg-white",

  // ── Badge ─────────────────────────────────────────────────
  badge: {
    show: true,
    text: "Web Hosting",
    /** Tailwind classes for the badge pill */
    className: "bg-blue-100 text-blue-600",
  },

  // ── Heading ───────────────────────────────────────────────
  h1: "Fast, Secure & Powerful Web Hosting in Nepal",
  /** Tailwind text-color class */
  h1Color: "text-gray-900",
  /** Tailwind text-size class (responsive string) */
  h1Size: "text-4xl lg:text-[48px]",

  // ── Description ───────────────────────────────────────────
  description:
    "Fast, secure, and reliable web hosting in Nepal starting at just Rs. 1,800/year. Get unlimited bandwidth, unlimited NVMe-SSD storage, free SSL, and 24/7 support. Join 12,000+ happy customers today.",
  descColor: "text-gray-500",
  descSize: "text-base sm:text-lg",

  // ── Pricing ───────────────────────────────────────────────
  pricing: {
    show: true,
    label: "Starting At",
    labelColor: "text-gray-400",
    price: "Rs 90",
    priceColor: "text-gray-900",
    cycle: "mo",
    duration: "(tri-annually)",
    discount: {
      show: true,
      text: "70% OFF",
      /** Tailwind classes for the floating pill */
      className: "bg-red-500 text-white",
    },
  },

  // ── Primary button ────────────────────────────────────────
  primaryBtn: {
    show: true,
    text: "Check Plans",
    href: "#plans",
    ariaLabel: "View available web hosting plans",
    /**
     * Full Tailwind class string — override padding, radius, colors freely.
     * The component applies these directly with no extra wrapper classes.
     */
    className:
      "bg-blue-600 text-white hover:bg-blue-700 active:scale-95 rounded-lg px-6 py-3 shadow-sm transition-all duration-200",
  },

  // ── Secondary button ──────────────────────────────────────
  secondaryBtn: {
    show: true,
    text: "Get a quotation",
    href: "#contact",
    ariaLabel: "Get a service quotation",
    className:
      "border-2 border-blue-600 text-blue-600 hover:bg-blue-50 active:scale-95 rounded-lg px-6 py-3 transition-all duration-200",
  },



  // ── Image ─────────────────────────────────────────────────
  image: {
    show: true,
    /**
     * Tailwind display class(es) controlling responsive visibility.
     * Default: hidden below lg, flex from lg upward.
     * Examples:
     *   "hidden md:flex"   → show from md+
     *   "flex"             → always show
     *   "hidden"           → always hide
     */
    showClass: "hidden lg:flex",
    src: "/hero.png",
    alt: "Hero illustration",
    width: 1060,
    height: 1060,
    /** Optional JSX rendered on top of the image wrapper */
    overlays: null,
    /** Extra Tailwind classes on the image wrapper */
    wrapperClassName: "",
    /** Extra Tailwind classes on the <Image> element */
    imgClassName: "object-contain drop-shadow-xl 2xl:min-w-[700px] ",
  },
};

// ─────────────────────────────────────────────────────────────
// Deep-merge helper (plain objects only, not arrays)
// ─────────────────────────────────────────────────────────────
function merge(defaults, overrides = {}) {
  const result = { ...defaults };
  Object.keys(overrides).forEach((key) => {
    const ov = overrides[key];
    const dv = defaults[key];
    if (
      ov !== null &&
      typeof ov === "object" &&
      !Array.isArray(ov) &&
      typeof dv === "object" &&
      dv !== null &&
      !Array.isArray(dv)
    ) {
      result[key] = merge(dv, ov);
    } else {
      result[key] = ov;
    }
  });
  return result;
}

function parsePositiveNumber(value) {
  const numericValue = typeof value === "string" ? Number(value) : value;
  if (Number.isFinite(numericValue) && numericValue > 0) {
    return numericValue;
  }
  return null;
}

function getGridProps(grids) {
  const numericGrids = parsePositiveNumber(grids);
  if (numericGrids !== null) {
    return {
      className: "",
      style: { gridTemplateColumns: `repeat(${numericGrids}, minmax(0, 1fr))` },
    };
  }

  if (typeof grids === "string" && grids.trim()) {
    return { className: grids, style: undefined };
  }

  return {
    className: "lg:grid-cols-2",
    style: undefined,
  };
}

function getSpanProps(span, fallbackClass, cssVariableName) {
  const numericSpan = parsePositiveNumber(span);
  if (numericSpan !== null) {
    return {
      className: "",
      style: { gridColumn: `span ${numericSpan} / span ${numericSpan}` },
    };
  }

  if (typeof span === "string" && span.trim()) {
    return { className: span, style: undefined };
  }

  return { className: fallbackClass, style: undefined };
}

// ─────────────────────────────────────────────────────────────
// Atomic sub-components
// ─────────────────────────────────────────────────────────────

function Badge({ badge }) {
  if (!badge?.show) return null;
  return (
    <span
      className={`inline-flex items-center w-fit px-4 py-1 rounded-full text-sm font-semibold tracking-wide mb-4 ${badge.className}`}
    >
      {badge.text}
    </span>
  );
}

function PricingBlock({ pricing }) {
  if (!pricing?.show) return null;
  const { label, labelColor, price, priceColor, cycle, duration, discount } = pricing;
  return (
    <div className="flex items-center gap-4 flex-wrap mb-6">
      <span className={` font-medium ${labelColor}`}>{label}</span>
      <div className="relative flex items-baseline gap-1.5">
        {discount?.show && (
          <span
            className={`absolute -top-3.5 right-12 text-[12px] font-bold px-2 py-0.5 rounded-full z-10 whitespace-nowrap ${discount.className}`}
          >
            {discount.text}
          </span>
        )}
        <span className={`text-5xl font-extrabold leading-none ${priceColor}`}>
          {price}
        </span>
        <span className={`flex items-center gap-2 text-sm leading-tight ${labelColor}`}>
          <span>/{cycle}</span>
          <span className="">{duration}</span>
        </span>
      </div>
    </div>
  );
}

function FeatureList({ features }) {
  if (!features?.length) return null;
  return (
    <ul className="flex flex-col gap-3 mb-6">
      {features.map((f, i) => (
        <li key={i} className="flex items-center gap-2 text-gray-600">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" clipRule="evenodd" d="M8 16C10.1217 16 12.1566 15.1571 13.6569 13.6569C15.1571 12.1566 16 10.1217 16 8C16 5.87827 15.1571 3.84344 13.6569 2.34315C12.1566 0.842855 10.1217 0 8 0C5.87827 0 3.84344 0.842855 2.34315 2.34315C0.842855 3.84344 0 5.87827 0 8C0 10.1217 0.842855 12.1566 2.34315 13.6569C3.84344 15.1571 5.87827 16 8 16ZM11.707 6.707C11.8892 6.5184 11.99 6.2658 11.9877 6.0036C11.9854 5.7414 11.8802 5.49059 11.6948 5.30518C11.5094 5.11977 11.2586 5.0146 10.9964 5.01233C10.7342 5.01005 10.4816 5.11084 10.293 5.293L7 8.586L5.707 7.293C5.5184 7.11084 5.2658 7.01005 5.0036 7.01233C4.7414 7.0146 4.49059 7.11977 4.30518 7.30518C4.11977 7.49059 4.0146 7.7414 4.01233 8.0036C4.01005 8.2658 4.11084 8.5184 4.293 8.707L6.293 10.707C6.48053 10.8945 6.73484 10.9998 7 10.9998C7.26516 10.9998 7.51947 10.8945 7.707 10.707L11.707 6.707Z" fill="#262626" />
          </svg>
          {f}
        </li>
      ))}
    </ul>
  );
}

function Buttons({ primaryBtn, secondaryBtn }) {
  return (
    <div className="flex flex-wrap gap-4 items-center mb-8">
      {primaryBtn?.show && (
        <Link
          href={primaryBtn.href}
          aria-label={primaryBtn.ariaLabel}
          className={`inline-flex items-center px-4 py-2 rounded-md justify-center font-semibold text-sm sm:text-base ${primaryBtn.className}`}
        >
          {primaryBtn.text}
        </Link>
      )}
      {secondaryBtn?.show && (
        <Link
          href={secondaryBtn.href}
          aria-label={secondaryBtn.ariaLabel}
          className={`inline-flex items-center px-4 py-2 rounded-md justify-center font-semibold text-sm sm:text-base ${secondaryBtn.className}`}
        >
          {secondaryBtn.text}
        </Link>
      )}
    </div>
  );
}

function Stats({ stats }) {
  if (!stats?.show || !stats.items?.length) return null;
  return (
    <div className="flex flex-wrap gap-6 pt-6 border-t border-gray-100">
      {stats.items.map((s, i) => (
        <div key={i} className="flex flex-col">
          <span className={`text-2xl font-extrabold leading-none ${stats.valueColor}`}>
            {s.value}
          </span>
          <span className={`text-xs mt-1 ${stats.labelColor}`}>{s.label}</span>
        </div>
      ))}
    </div>
  );
}

function HeroImage({ image }) {
  if (!image?.show) return null;
  return (
    <div className={`relative  h-full items-center justify-center ${image.showClass} ${image.wrapperClassName}`}>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        priority
        className={`w-full  h-full ${image.imgClassName} object-cover`}
      />
      {image.overlays}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Content column (shared by split + reversed layouts)
// ─────────────────────────────────────────────────────────────
function ContentBlock({ p, centered = false }) {
  return (
    <div className={`flex flex-col ${centered ? "items-center" : ""}`}>
      <Badge badge={p.badge} />

      <h1
        className={`font-bold leading-tight mb-4 ${p.h1Color} ${p.h1Size} ${centered ? "text-center" : ""
          }`}
      >
        {p.h1}
      </h1>

      <p
        className={`leading-relaxed mb-6 ${p.descColor} ${p.descSize} ${centered ? "text-center max-w-2xl" : "max-w-xl"
          }`}
      >
        {p.description}
      </p>

      <FeatureList features={p.features} />

      <PricingBlock pricing={p.pricing} />

      <Buttons primaryBtn={p.primaryBtn} secondaryBtn={p.secondaryBtn} />

      <Stats stats={p.stats} />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Main export
// ─────────────────────────────────────────────────────────────

/**
 * ReusableHero — fully prop-driven hero section using Tailwind CSS.
 *
 * @example — use all defaults
 * <ReusableHero />
 *
 * @example — override select props (deep-merged with defaults)
 * <ReusableHero
 *   layout="reversed"
 *   grids={5}
 *   leftSpan={2}
 *   rightSpan={3}
 *   h1="Cloud Hosting for Everyone"
 *   bgclassName="bg-slate-950"
 *   h1Color="text-white"
 *   descColor="text-slate-400"
 *   primaryBtn={{ text: "Start Free Trial", href: "/signup", className: "bg-emerald-500 text-white hover:bg-emerald-600 rounded-full px-8 py-3 transition-colors" }}
 *   secondaryBtn={{ show: false }}
 *   stats={{ show: false }}
 *   image={{
 *     showClass: "hidden md:flex",
 *     src: "/server-art.png",
 *     alt: "Cloud server",
 *     overlays: <div className="absolute -top-4 right-6 rounded-2xl bg-white px-4 py-2 shadow-lg">New</div>,
 *   }}
 * />
 *
 * @example — centered layout
 * <ReusableHero layout="centered" minHeight="min-h-[70vh]" />
 */
export default function ReusableHero(userProps = {}) {
  const p = merge(DEFAULT_PROPS, userProps);

  // ── Centered ─────────────────────────────────────────────
  if (p.layout === "centered") {
    return (
      <section
        className={`w-full ${p.bgClass} ${p.minHeight} flex items-center`}
        aria-label="Hero section"
      >
        <div className="container mx-auto  py-20 flex flex-col items-center gap-10">
          <ContentBlock p={p} centered />
          {p.image?.show && (
            <div className="w-full  flex justify-center">
              <Image
                src={p.image.src}
                alt={p.image.alt}
                width={p.image.width}
                height={p.image.height}
                priority
                className={`w-full bg-black  h-auto ${p.image.imgClassName}`}
              />
            </div>
          )}
        </div>
      </section>
    );
  }

  // ── Split / Reversed ──────────────────────────────────────
  const isReversed = p.layout === "reversed";
  const gridProps = getGridProps(p.grids);
  const leftSpanProps = getSpanProps(p.leftSpan, "lg:col-span-1");
  const rightSpanProps = getSpanProps(p.rightSpan, "lg:col-span-1");
  const contentProps = isReversed ? rightSpanProps : leftSpanProps;
  const imageProps = isReversed ? leftSpanProps : rightSpanProps;

  return (
    <section
      className={`w-full  ${p.bgClass} ${p.minHeight} flex items-center`}
      aria-label="Hero section"
    >
      <div
        className={`mx-auto grid gap-12 items-center grid-cols-1 ${gridProps.className}`}
        style={gridProps.style}
      >
        <div
          className={`${contentProps.className} ${isReversed ? "lg:order-2" : "lg:order-1"}`}
          style={contentProps.style}
        >
          <ContentBlock p={p} />
        </div>
        <div
          className={`${imageProps.className} ${isReversed ? "lg:order-1" : "lg:order-2"}`}
          style={imageProps.style}
        >
          <HeroImage image={p.image} />
        </div>
      </div>
    </section>
  );
}