import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Button from "@/components/reusables/Button";
import Image from "next/image";

const sectors = [
  {
    title: "Healthcare",
    description:
      "Analyze patient data and hospital operations to enhance care and quality.",
    bg: "#FFE2E2",
    img: "/images/optimized/microsoft-partner/grid1.png",
    height: 214,
    width: 239,
    alt: "Pipeline Management",
  },
  {
    title: "Retail & E-commerce",
    description:
      "Track sales trends, customer buying habits, and inventory levels in real time.",
    bg: "#E9FFEF",
    img: "/images/optimized/microsoft-partner/grid2.png",
    height: 204,
    width: 380,
    alt: "Multichannel Communications",
  },
  {
    title: "Education & NGOs",
    description:
      "Measure program impact, manage funding, and monitor beneficiary progress.",
    bg: "#E6F0FF",
    img: "/images/optimized/microsoft-partner/grid3.png",
    height: 217,
    width: 352,
    alt: "Contact & Deal Management",
  },
  {
    title: "Hospitality & Tourism",
    description:
      "Understand booking patterns, customer feedback, and seasonal demand.",
    bg: "#FFFBDF",
    img: "/images/optimized/microsoft-partner/grid4.png",
    height: 199,
    width: 314,
    alt: "Pipeline Management",
  },
  {
    title: "Financial Services",
    description:
      "Simplify budgeting and financial reporting with up-to-date dashboards.",
    bg: "#C5F0EC",
    img: "/images/optimized/microsoft-partner/grid5.png",
    height: 206,
    width: 361,
    alt: "Multichannel Communications",
  },
  {
    title: "Manufacturing & Supply Chain",
    description:
      "Monitor production efficiency, supplier performance, and delivery times.",
    bg: "#F0E0FF",
    img: "/images/optimized/microsoft-partner/grid6.png",
    height: 164,
    width: 380,
    alt: "Contact & Deal Management",
  },
];

const Business = () => {
  return (
    <div className="container pb-12">
      <div
        className={
          "font-[700] text-[22px] sm:text-3xl md:text-4xl lg:text-[40px] sm:leading-[44px] lg:leading-[50.4px] text-[#12141D] text-center pb-12 max-w-[841px] mx-auto overflow-hidden " +
          montserratfont
        }
      >
        <h2>How Power BI Helps Nepali Businesses Make Smarter Decisions</h2>
        <h3
          className={
            "font-[500] text-sm sm:text-base lg:text-lg text-center leading-[22px] lg:leading-[140%] text-[#202020] py-5 " +
            dmsansfont
          }
        >
          Give life to your data-driven insights with the Ultimate tool you need
          to create and connect. Supercharge your Microsoft 365 with Power BI
          today.
        </h3>
        <div className="flex items-center justify-center w-full">
          <Button
            className="bg-[#0067B8] text-white"
            aria-label="Check our available plans"
            href="/microsoft-power-bi-in-nepal/"
          >
            Get Started Today
          </Button>
        </div>
      </div>

      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">
        {sectors.map((sector, idx) => (
          <div
            key={idx}
            className="grid rounded-2xl"
            style={{ backgroundColor: sector.bg }}
          >
            <div
              className={
                "justify-center items-center rounded-t-2xl hidden md:flex px-8 pt-8 "
              }
            >
              <Image
                src={sector.img}
                height={sector.height}
                width={sector.width}
                alt={sector.alt}
              />
            </div>
            <div className="p-6 flex flex-col justify-end items-center text-center">
              <p
                className={
                  "font-[600] text-lg md:text-xl lg:text-2xl text-[#303030] leading-[100%] " +
                  poppinsfont
                }
              >
                {sector.title}
              </p>
              <p
                className={
                  "font-[500] text-sm sm:text-base text-[#565656] leading-[140%] max-w-[368px] pt-2 " +
                  dmsansfont
                }
              >
                {sector.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Business;
