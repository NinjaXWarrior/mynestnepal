import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

const ratingData = [
  { src: "trust", score: "4.5", reviews: "150+", isTrustpilot: true },
  { src: "Google", score: "4.5", reviews: "300+" },
  // { src: "advice", score: "4.7", reviews: "19" },
  { src: "facebook", score: "4.5", reviews: "200+" },
];

const Star = () => {
  return (
    <div className="bg-white">
      <div className="container my-12">
        <div className="h-[1.5px] bg-gradient-to-r from-gray-50/50 via-gray-200 to-gray-50/50"></div>
        <div className="flex flex-col lg:flex-row py-1">
          <div className="flex justify-center items-center px-4 lg:px-8 py-4 lg:py-0">
            <p
              className={
                " text-xl leading-7 text-[#242424] max-w-sm text-center sm:text-start " +
                dmsansfont
              }
            >
              Trusted and Recommended over
            </p>
          </div>

          <div className="hidden lg:block border-x-2 border-black h-auto my-8 "></div>

          <div className="flex flex-wrap items-center justify-center md:grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-10 px-4 lg:pl-16 py-4 overflow-y-auto w-full snap-start scrollbar-hide">
            {ratingData.map((item, index) => (
              <div key={index} className="leading-4 flex flex-col items-center md:items-start justify-center">
                <Image
                  height={64}
                  width={250}
                  alt="star"
                  src={`/images/optimized/zohocrm/${item.src}.svg`}
                  className="object-contain mb-2 !max-w-[200px] md:!max-w-[190px] w-[150px] md:w-full"
                />

                {item.isTrustpilot ? (
                  <p
                    className={
                      " text-sm leading-4 text-[#191919]  " + dmsansfont
                    }
                  >
                    {/* {item.reviews} TrustScore{" "}|{" "}
                  <span className="font-bold">{item.score} / 5</span> */}
                    TrustScore <span className="font-bold">{item.score}</span> |{" "}
                    <span className="font-bold">{item.reviews}</span> Reviews
                  </p>
                ) : (
                  <p
                    className={
                      " text-sm leading-4 text-[#123455]  " + dmsansfont
                    }
                  >
                    <b> {item.score}</b> | <b>{item.reviews} </b>Reviews
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="h-[1.5px] bg-gradient-to-r from-gray-50/50 via-gray-200 to-gray-50/50"></div>
      </div>
    </div>
  );
};

export default Star;
