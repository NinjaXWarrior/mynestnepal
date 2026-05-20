import Image from "next/image";
import Link from "next/link";
import AffiliateCarousel from "./AffiliateCarousel";

const features = [
  {
    id: 1,
    title: "High Conversion and Retention",
    description:
      "Our reliable hosting solutions make it easy to succeed in affiliate marketing in Nepal. Convert your audience effectively while increasing sign-ups and long-term retention perfect for those looking to earn money online in Nepal.",
    card: "/images/optimized/affiliates/item.png",
  },
  {
    id: 2,
    title: "Monthly Lifetime Earnings",
    description:
      "Earn container monthly commissions through one of the best affiliate programs in Nepal. With low churn rates, you can build passive income and make money with affiliate marketing in Nepal for the long term.",
    card: "/images/optimized/affiliates/item4.png",
  },
  {
    id: 3,
    title: "Extended Conversion Window",
    description:
      "Our 90-day tracking cookie makes Nepal affiliate marketing easier by giving you full credit for referrals. Ideal for affiliate marketing beginners in Nepal learning how affiliate marketing works in Nepal.",
    card: "/images/optimized/affiliates/item3.png",
  },
  {
    id: 4,
    title: "30% Recurring Commission",
    description:
      "Earn up to 30% recurring commission, one of the best online income sources in Nepal. Perfect for creators exploring affiliate marketing without investment in Nepal and building sustainable online earning in Nepal.",
    card: "/images/optimized/affiliates/item1.png",
  },
];

export default function WhyPromote() {
  return (
    <section className="w-full  py-16 relative">
      <Image fill src="/images/optimized/affiliates/shape_affiliate.png" alt="bg" />
      <div className="container relative z-[2]">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-medium text-white mb-12">
          Affiliate Program Designed for Your Success{" "}
        </h2>

        {/* Mobile only: Embla Carousel */}
        <div className="sm:hidden">
          <AffiliateCarousel features={features} />
        </div>

        {/* sm and above: Grid */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div key={feature.id} className="flex flex-col gap-5">
              <Image
                width={284}
                height={284}
                alt={feature.title}
                src={feature.card}
                className="object-contain w-full h-auto "
              />
              <div>
                <h3 className="text-white text-2xl font-medium mb-3 tracking-[0.4px]">
                  {feature.title}
                </h3>
                <p className="text-blue-200 text-lg leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className=" grid grid-cols-1 md:grid-cols-2 gap-8 items-center mt-[5rem]">
          <div className="space-y-4">
            <h3 className=" text-5xl text-white leading-[130%] max-w-md font-medium">
              Start earning up to $300 today!
            </h3>
            <div className=" flex gap-4 items-center">
              <Link href={"https://myaccount.nestwebhost.com/register.php"}>
                <button className="px-4 py-3 rounded-lg bg-[#0062CA] text-white scale-95 duration-200 transition-transform cursor-pointer hover:scale-100">
                  Get Started
                </button>
              </Link>
              <Link
                href="https://api.whatsapp.com/send?phone=9779815111199"
                target="_blank "
                rel="noopener noreferrer"
              >
                <button className="px-4 py-3 rounded-lg bg-white text-[#0A1616] scale-95 duration-200 transition-transform cursor-pointer hover:scale-100">
                  Have a question?
                </button>
              </Link>
            </div>
          </div>
          <div className="flex justify-start">
            <Image
              className="w-[537px] h-auto object-contain ml-auto"
              src="/images/optimized/affiliates/ananta.png"
              width={537}
              height={496}
              alt="Affiliate"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
