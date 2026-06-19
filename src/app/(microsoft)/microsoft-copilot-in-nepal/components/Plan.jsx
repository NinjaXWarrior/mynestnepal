"use client";
import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import whmcsData from "../../../../../data/whmcs.json";
import "./Plan.css";

const Plan = () => {
  const [plan, setPlan] = useState({
    title: "Microsoft Copilot",
    price: 0,
    features: [
      "Create documents and emails in seconds ",
      "Summarize long meetings and chats ",
      "Analyze data and build charts easily ",
      "Design impressive presentations instantly ",
    ],
  });

  useMemo(() => {
    const getPrices = async () => {
      const data = whmcsData.products.product;

      data.map((item) => {
        if (item.slug === "microsoft-copilot") {
          setPlan({
            ...plan,
            price: item.pricing.NPR.annually,
          });
        }
      });
    };
    getPrices();
  }, []);

  return (
    <div
      className="container bg-[#37482D] rounded-xl mx-auto px-4 relative py-10"
      id="plans"
    >
      <div className="">
        <div className="pb-20">
          <h2
            className={
              "font-semibold text-[22px] sm:text-4xl lg:text-[42px] sm:leading-[44px] md:leading-[52px] text-white! text-center pb-2 px-2 "
            }
          >
            Choose the Microsoft Copilot Plan for Your Business
          </h2>
          <p
            className={
              "text-sm sm:text-base md:text-lg text-[#e4e4e4] text-center px-2 "
            }
          >
            Empower modern teams with secure AI-powered collaboration through
            Microsoft Copilot.
          </p>
        </div>
      </div>
      <div className="md:px-8 xl:px-30 relative bg-transparent">
        <div className="relative w-full sm:rounded-xl gradient-border shadow-md mx-auto bg-transparent">

          <div className="p-8  grid grid-cols-1 lg:grid-cols-2 lg:divide-x-[1.36px] divide-[#EAECF7]">
            <div className="flex flex-col justify-between gap-4 ">
              <div className="flex gap-4 items-center">
                <Image
                  src="/images/optimized/copilot/copilotplan.png"
                  height={80}
                  width={80}
                  alt="copilotplan"
                />
                <div>
                  <h3
                    className={
                      "font-medium text-2xl sm:text-[24px] sm:leading-[42px] text-[#18181F] "
                    }
                  >
                    {plan.title}
                  </h3>
                  <div
                    className={
                      "flex-col sm:flex-row sm:gap-8 text-[22px] text-black hidden sm:flex"
                    }
                  >
                    <div className="flex gap-2 items-center">
                      <svg width="12" height="18" viewBox="0 0 12 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10 0C10.5304 0 11.0391 0.210714 11.4142 0.585787C11.7893 0.960859 12 1.46957 12 2V15.3333C12 15.8638 11.7893 16.3725 11.4142 16.7475C11.0391 17.1226 10.5304 17.3333 10 17.3333H2C1.46957 17.3333 0.960859 17.1226 0.585787 16.7475C0.210714 16.3725 0 15.8638 0 15.3333V2C0 1.46957 0.210714 0.960859 0.585787 0.585787C0.960859 0.210714 1.46957 0 2 0H10ZM2 1.33333C1.82319 1.33333 1.65362 1.40357 1.5286 1.5286C1.40357 1.65362 1.33333 1.82319 1.33333 2V15.3333C1.33333 15.5101 1.40357 15.6797 1.5286 15.8047C1.65362 15.9298 1.82319 16 2 16H10C10.1768 16 10.3464 15.9298 10.4714 15.8047C10.5964 15.6797 10.6667 15.5101 10.6667 15.3333V2C10.6667 1.82319 10.5964 1.65362 10.4714 1.5286C10.3464 1.40357 10.1768 1.33333 10 1.33333H2ZM8.09333 14.2093C8.19883 14.2308 8.29367 14.288 8.3618 14.3713C8.42992 14.4547 8.46714 14.559 8.46714 14.6667C8.46714 14.7743 8.42992 14.8787 8.3618 14.962C8.29367 15.0453 8.19883 15.1026 8.09333 15.124L8 15.1333H4C3.87623 15.1333 3.75753 15.0842 3.67002 14.9966C3.5825 14.9091 3.53333 14.7904 3.53333 14.6667C3.53333 14.5429 3.5825 14.4242 3.67002 14.3367C3.75753 14.2492 3.87623 14.2 4 14.2H8L8.09333 14.2093Z" fill="black" />
                      </svg>{" "}
                      <span className="text-sm sm:text-base">Mobile</span>
                    </div>
                    <div className="flex gap-2 items-center">
                      {" "}

                      <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M7.875 17.5H10.5M10.5 17.5H13.125M10.5 17.5V14.875M10.5 14.875H16.625C17.0891 14.875 17.5342 14.6906 17.8624 14.3624C18.1906 14.0342 18.375 13.5891 18.375 13.125V5.25C18.375 4.78587 18.1906 4.34075 17.8624 4.01256C17.5342 3.68437 17.0891 3.5 16.625 3.5H4.375C3.91087 3.5 3.46575 3.68437 3.13756 4.01256C2.80937 4.34075 2.625 4.78587 2.625 5.25V13.125C2.625 13.5891 2.80937 14.0342 3.13756 14.3624C3.46575 14.6906 3.91087 14.875 4.375 14.875H10.5Z" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                      </svg>

                      <span className="text-sm sm:text-base">Web</span>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className={
                  "flex gap-5 text-[22px] text-black sm:hidden"
                }
              >
                <div className="flex gap-2 items-center">
                  <svg width="12" height="18" viewBox="0 0 12 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10 0C10.5304 0 11.0391 0.210714 11.4142 0.585787C11.7893 0.960859 12 1.46957 12 2V15.3333C12 15.8638 11.7893 16.3725 11.4142 16.7475C11.0391 17.1226 10.5304 17.3333 10 17.3333H2C1.46957 17.3333 0.960859 17.1226 0.585787 16.7475C0.210714 16.3725 0 15.8638 0 15.3333V2C0 1.46957 0.210714 0.960859 0.585787 0.585787C0.960859 0.210714 1.46957 0 2 0H10ZM2 1.33333C1.82319 1.33333 1.65362 1.40357 1.5286 1.5286C1.40357 1.65362 1.33333 1.82319 1.33333 2V15.3333C1.33333 15.5101 1.40357 15.6797 1.5286 15.8047C1.65362 15.9298 1.82319 16 2 16H10C10.1768 16 10.3464 15.9298 10.4714 15.8047C10.5964 15.6797 10.6667 15.5101 10.6667 15.3333V2C10.6667 1.82319 10.5964 1.65362 10.4714 1.5286C10.3464 1.40357 10.1768 1.33333 10 1.33333H2ZM8.09333 14.2093C8.19883 14.2308 8.29367 14.288 8.3618 14.3713C8.42992 14.4547 8.46714 14.559 8.46714 14.6667C8.46714 14.7743 8.42992 14.8787 8.3618 14.962C8.29367 15.0453 8.19883 15.1026 8.09333 15.124L8 15.1333H4C3.87623 15.1333 3.75753 15.0842 3.67002 14.9966C3.5825 14.9091 3.53333 14.7904 3.53333 14.6667C3.53333 14.5429 3.5825 14.4242 3.67002 14.3367C3.75753 14.2492 3.87623 14.2 4 14.2H8L8.09333 14.2093Z" fill="black" />
                  </svg>{" "}
                  <span className="text-sm sm:text-base">Mobile</span>
                </div>
                <div className="flex gap-2 items-center">
                  {" "}

                  <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M7.875 17.5H10.5M10.5 17.5H13.125M10.5 17.5V14.875M10.5 14.875H16.625C17.0891 14.875 17.5342 14.6906 17.8624 14.3624C18.1906 14.0342 18.375 13.5891 18.375 13.125V5.25C18.375 4.78587 18.1906 4.34075 17.8624 4.01256C17.5342 3.68437 17.0891 3.5 16.625 3.5H4.375C3.91087 3.5 3.46575 3.68437 3.13756 4.01256C2.80937 4.34075 2.625 4.78587 2.625 5.25V13.125C2.625 13.5891 2.80937 14.0342 3.13756 14.3624C3.46575 14.6906 3.91087 14.875 4.375 14.875H10.5Z" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>

                  <span className="text-sm sm:text-base">Web</span>
                </div>
              </div>
              <div className={"font-semibold text-[#18181F] "}>
                <span className="text-4xl md:text-6xl lg:text-[52px] leading-none">
                  रु.
                </span>{" "}
                <span className="text-4xl md:text-6xl lg:text-[52px] leading-none">
                  {plan.price}
                </span>
                <span className="text-lg leading-8 text-[#18181F]/60">
                  /year
                </span>
                <div
                  className={
                    "text-sm sm:text-base leading-6 text-[#494949]/80 "
                  }
                >
                  Exclusive of taxes
                </div>
              </div>
            </div>
            <div className="flex flex-col md:px-6">
              <ul className="flex flex-col gap-4 py-6">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="size-5 shrink-0 bg-[#37482D] rounded-full  flex justify-center items-center mt-1">
                      <Check strokeWidth={2.5} color="#fff" size={12} />
                    </div>
                    <span
                      className={
                        "text-sm sm:text-base md:text-lg  sm:leading-7 text-[#494949] max-w-[444px] "
                      }
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col md:flex-row gap-4 mt-6 justify-between">
                <Link
                  href="https://myaccount.nestwebhost.com/store/microsoft-office-365/microsoft-copilot"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    "bg-[#37482D] text-white lg:text-nowrap font-medium text-[14.5px] py-3 px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap rounded-md text-center "
                  }
                  aria-label="Buy Microsoft Copilot — opens in a new tab"
                >
                  Buy Now
                </Link>



                <Link
                  href="https://myaccount.nestwebhost.com/store/microsoft-office-365/microsoft-copilot"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    "text-[#000000] lg:text-nowrap font-medium text-[14.5px] sm:text-base py-3 px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap rounded-md text-center "
                  }
                  aria-label="Buy Microsoft Copilot — opens in a new tab"
                >
                  Talk to Sales
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Plan;
