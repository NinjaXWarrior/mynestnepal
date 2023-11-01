import Link from "next/link";

function Card({ cardDes, cardImg, alt, ctaLink, cardTitle }) {
  return (
    <div class="border-2 rounded-xl max-w-[85%] lg:max-w-[100%]">
      <img
        class="flex justify-center w-full object-contain mt-10 h-[60px] md:h-[70px] lg:h-[80px] aspect-square"
        src={cardImg}
        alt={alt}
      />
      <div class="text-center mt-3 text-[18px] font-extrabold">{cardTitle}</div>
      <div class="text-center mt-5 px-5 text-gray-400">{cardDes}</div>
      <Link href={ctaLink}>
        <div class="hover:-translate-y-2 transition duration-500 flex justify-center mt-5 mb-5 w-full">
          <button class="rounded-lg py-5 mb-4 px-[25%] bg-[#1D4191] text-white">
            Learn More
          </button>
        </div>
      </Link>
    </div>
  );
}

export default Card;
