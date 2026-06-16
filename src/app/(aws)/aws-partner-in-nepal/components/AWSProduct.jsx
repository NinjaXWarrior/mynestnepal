"use client";
import Image from "next/image";
import { AWS_PRODUCT_PAGE_DATA } from "../constant";

const AWSProduct = () => {
  return (
    <div className="container pt-6 pb-12">
      <div
        className={
          "font-bold text-[22px] sm:text-3xl md:text-4xl lg:text-[40px] sm:leading-[44px] lg:leading-[50.4px] text-[#242424] text-center pb-12 "
        }
      >
        <h2>{AWS_PRODUCT_PAGE_DATA.header.title}</h2>
        <h3
          className={
            "font-normal text-sm sm:text-base text-center leading-[22px] text-[#393939] pt-5 "
          }
        >
          {AWS_PRODUCT_PAGE_DATA.header.subtitle}
        </h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {AWS_PRODUCT_PAGE_DATA.products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-2xl shadow-[0px_4px_21px_2px_#00000014] flex flex-col justify-between items-center text-center hover:scale-[1.03] transition-all duration-300 ease-in-out"
          >
            <div>
              <Image
                width={400}
                height={232}
                src={product.imageSrc}
                alt={product.title}
              />
            </div>
            <div className="p-6">
              <p className={"font-semibold text-lg sm:text-xl leading-[130%] "}>
                {product.title}
              </p>
              <p
                className={
                  "max-w-[341px] font-[300] text-sm sm:text-base leading-[130%] text-[#393939] pt-2 "
                }
              >
                {product.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AWSProduct;
