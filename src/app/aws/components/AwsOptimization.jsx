import Image from "next/image";
import Link from "next/link";

function CheckIcon() {
  return (
    <svg
      className="w-5 h-5 text-[#0062CA] flex-shrink-0 mt-0.5"
      viewBox="0 0 20 20"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function AwsOptimization({
  btn_link,
  list,
  title,
  content,
  btnClass,
  reverse,
  imgSrc,
}) {
  return (
    <section className="w-full bg-white ">
      <div
        className={` consistent flex flex-col sm:flex-col-reverse ${reverse ? "lg:flex-row-reverse" : "lg:flex-row"}  gap-8 md:gap-10 xl:gap-14 2xl:gap-20 items-start xl:items-center `}
      >
        <Image
          quality={90}
          className="h-auto object-cover sm:object-contain w-full sm:w-[420px] xl:w-[646px]"
          height={525}
          width={647}
          src={imgSrc}
          alt="cover"
        />

        {/* Right — Content */}
        <div className="flex flex-col gap-6 flex-1">
          <h2 className="text-[28px] sm:text-[36px] xl:text-[44px] leading-[115%] xl:leading-[120%] font-bold">
            {title}
          </h2>

          <p className=" text-[16px] leading-[24px] font-[400] text-justify sm:text-left 2xl:max-w-3xl">
            {content}
          </p>

          <ul className="flex flex-col gap-4">
            {list.map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckIcon className="text-[#0062CA]" />
                <span className="text-gray-800 text-[15px] leading-relaxed">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-2">
            <Link href={btn_link}>
              <button
                className={`${btnClass ? btnClass : "bg-black text-white"} border-2  text-sm font-semibold px-7 py-3 rounded-xl transition-colors duration-200 `}
              >
                Get started
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
