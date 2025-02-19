import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

const ratingData = [
  { src: "trustwhite", score: "4.7", reviews: "100", isTrustpilot: true },
  { src: "GOOGLEwhite", score: "4.5", reviews: "123" },
  { src: "advicewhite", score: "4.7", reviews: "5,732" },
  { src: "facebookwhite", score: "4.5", reviews: "51" },
];

const Star = () => {
  return (
    <div className="container pt-12 mb-12">
      <div className="h-[1.5px] bg-gradient-to-r from-gray-50/50 via-gray-200 to-gray-50/50"></div>
      <div className="flex flex-col lg:flex-row py-1">
        <div className="flex justify-center items-center px-4 lg:px-8 py-4 lg:py-0">
          <p
            className={
              " text-xl leading-7 text-white max-w-sm text-center sm:text-start " +
              dmsansfont
            }
          >
            Trusted and Recommended over
          </p>
        </div>

        <div className="hidden lg:block border-x-2 border-white h-auto my-8 "></div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-10 px-4 lg:pl-16 py-4 overflow-y-auto w-full snap-start scrollbar-hide">
          {ratingData.map((item, index) => (
            <div key={index} className="leading-4">
              <Image
                height={64}
                width={1000}
                alt="star"
                src={`/images/zohocrm/${item.src}.png`}
                className="object-contain mb-2 !max-w-[200px] md:!max-w-[190px] w-[150px] md:w-full"
              />

              {item.isTrustpilot ? (
                <p
                  className={
                    "text-xs md:text-sm leading-4 text-white " + poppinsfont
                  }
                >
                  TrustScore{" "}
                  <span className="font-bold">
                    {item.score} {item.reviews}
                  </span>{" "}
                  reviews
                </p>
              ) : (
                <p
                  className={
                    "text-xs md:text-sm leading-4 text-white " + dmsansfont
                  }
                >
                  <b> {item.reviews}</b> Reviews | <b>{item.score}/5</b>
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="h-[1.5px] bg-gradient-to-r from-gray-50/50 via-gray-200 to-gray-50/50"></div>
    </div>
  );
};

export default Star;
