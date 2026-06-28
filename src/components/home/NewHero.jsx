"use client";
import HeroData from "@/data/home.json";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Suspense, useState } from "react";
import CountUp from "react-countup";
import HoverButton from "../ui/HoverButton";
import "./Home.css";
import VerticalCarousel from "./VerticalCarousel";
const Modal = dynamic(() => import("@/components/reusables/Modal"), { ssr: false });

function NewHero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [category, setCategory] = useState("All");
  // const [activeTab, setActiveTab] = useState("web-hosting");

  return (
    <>
      <Suspense fallback={null}>
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      </Suspense>

      <div className="relative max-w-screen   2xl:py-2   mb-12 lg:mb-0">


        <div className="absolute pointer-events-none left-0 right-0 bottom-0 top-0 max-w-screen ">
          <div className="h-full w-full hidden md:block relative">
            <div className="absolute hero-box h-70 w-80 min-[1800px]:h-80! blur-[500px]! min-[1800px]:blur-[150px]! min-[1800px]:w-70! left-[-10%] top-1/2 translate-y-[-40%]"></div>
            <div className="absolute hero-box h-50 w-80 min-[1800px]:h-80! min-[1800px]:blur-[150px]! min-[1800px]:w-70! right-0 translate-y-[-60%] top-1/2 translate-x-[-50%]"></div>
          </div>
        </div>



        <div className="container grid lg:grid-cols-2 xl:grid-cols-10 gap-10 2xl:gap-10 items-center ">
          <div className="xl:col-span-4 h-fit flex flex-col pt-4 sm:pt-8  ">
            <div className="max-w-xl">
              <span className="home-badge  font-medium px-3 py-1 rounded-full flex w-fit mb-4">
                {HeroData.hero.badge}
              </span>
              <h1>{HeroData.hero.title}</h1>
              <p className="leading-tight lg:max-w-131.25 sm:leading-relaxed text-sm sm:text-lg pt-2.5 sm:pt-4.5 text-[#393939] text-left">
                {HeroData.hero.description}
              </p>
              <div className="py-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6">
                  <div className="space-y-2 w-fit">
                    <div className="relative ">
                      <p
                        className={
                          "text-sm sm:text-base lg:text-lg leading-5 sm:leading-6 tracking-wide  "
                        }
                      >
                        Starting At
                      </p>
                    </div>

                    <div className="relative flex items-baseline gap-1 sm:gap-2">
                      <div className="shine-bg absolute -top-2 sm:-top-3 right-8 sm:right-9 text-white font-bold text-[10px] sm:text-xs px-1.5 sm:px-2.5 py-0.5 sm:py-1.5 rounded-full shadow-md z-[1]">
                        70% OFF
                      </div>
                      <p className="text-3xl sm:text-4xl lg:text-5xl font-bold">
                        Rs 90
                      </p>
                      <div className={"flex items-end "}>
                        <span className="text-sm sm:text-lg">
                          /mo{" "}
                          <span className="text-[10px] sm:text-xs">
                            {" "}
                            (Triennially)
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className={
                  "flex flex-row gap-4 text-center  font-semibold text-base mt-3 items-center justify-start"
                }
              >
                <HoverButton
                  href="#plans"
                  aria-label="View available web hosting plans"
                  className="rounded-lg bg-linear-to-br! from-[#1A326D] to-[#045DC3] text-white"
                  variant="default"
                >
                  View Plans
                </HoverButton>
                <HoverButton
                  aria-label="Get a service quotation"
                  variant="outline"
                  className=" bg-[#D4E1FF] rounded-md! text-[#1D1D1D]! border-0! sm:w-auto"
                  onClick={() => setIsModalOpen(true)}
                >
                  Get a Quote
                  <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2 14L12 4M12 14V4H2" stroke="#1E1E1E" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </HoverButton>
              </div>

              <form
                method="post"
                action="https://myaccount.nestwebhost.com/cart.php?a=add&domain=register&query"
                className="mt-8 flex items-center bg-white pl-4 pr-2 py-1.5 rounded-xl border border-gray-200/60 shadow-xs"
              >
                <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
                  <path fillRule="evenodd" clipRule="evenodd" d="M13.3695 14.9779C12.1517 15.9306 10.6183 16.4984 8.95232 16.4984C4.98971 16.4984 1.77734 13.286 1.77734 9.32337C1.77734 5.36071 4.98971 2.14835 8.95232 2.14835C12.915 2.14835 16.1273 5.36071 16.1273 9.32337C16.1273 10.9893 15.5595 12.5227 14.6069 13.7405L18.8896 18.0232C19.2313 18.3649 19.2313 18.919 18.8895 19.2607C18.5478 19.6023 17.9938 19.6023 17.6521 19.2607L13.3695 14.9779ZM14.3773 9.32337C14.3773 12.3195 11.9485 14.7484 8.95232 14.7484C5.9562 14.7484 3.52734 12.3195 3.52734 9.32337C3.52734 6.32721 5.9562 3.89835 8.95232 3.89835C11.9485 3.89835 14.3773 6.32721 14.3773 9.32337Z" fill="#797980" />
                </svg>
                <input
                  type="text"
                  name="query"
                  placeholder="Search your domain.."
                  className="w-full py-2.5 px-3 text-sm text-gray-700 placeholder-gray-400 border-none outline-none bg-transparent"
                />
                <div className="h-6 w-px bg-gray-200 shrink-0 mx-1" />
                <div className="relative shrink-0">
                  <select
                    name="category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="pl-3 pr-6 py-2 text-sm text-gray-700 bg-transparent border-none outline-none appearance-none cursor-pointer"
                  >
                    <option value="All">All</option>
                    <option value="Popular">Popular</option>
                    <option value="Tech">Tech</option>
                    <option value="Commerce">Commerce</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pointer-events-none text-gray-500">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                <button
                  type="submit"
                  aria-label="Search domain"
                  className="bg-[#0044BB]  rounded-md px-4! py-2 text-white flex justify-center items-center shrink-0"
                >
                 Search
                </button>
              </form>
            </div>
          </div>

          <div className="overflow-hidden xl:col-span-6 xl:min-h-120  relative flex justify-center items-center">
            <div className="flex relative justify-center items-center 2xl:items-start  h-fit w-full">
              <div className="absolute inset-0 flex justify-center items-center z-20">
                <div className="pr-20 sm:pr-40 h-50 sm:h-87.5 w-full max-w-md">
                  <VerticalCarousel
                    items={[
                      {
                        icon: (
                          <svg
                            className="size-5 sm:size-7!"
                            viewBox="0 0 14 14"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M10.7819 1.57251C10.7669 1.50708 10.6399 1.50708 10.6249 1.57251C10.5256 2.00528 10.3233 2.67394 9.96744 3.02976C9.61168 3.38557 8.94302 3.58794 8.5102 3.68717C8.44478 3.70218 8.44478 3.82923 8.5102 3.84424C8.94302 3.94347 9.61168 4.14583 9.96744 4.50165C10.3233 4.85746 10.5256 5.52612 10.6249 5.95889C10.6399 6.02433 10.7669 6.02433 10.7819 5.95889C10.8811 5.52612 11.0836 4.85746 11.4394 4.50165C11.7952 4.14583 12.4638 3.94347 12.8966 3.84424C12.9621 3.82923 12.9621 3.70218 12.8966 3.68717C12.4638 3.58794 11.7952 3.38557 11.4394 3.02976C11.0836 2.67394 10.8811 2.00528 10.7819 1.57251ZM6.43764 3.30834C6.42487 3.24242 6.30879 3.24242 6.29602 3.30834C6.14439 4.09074 5.73196 5.79339 4.89494 6.6304C4.05793 7.46742 2.35527 7.87984 1.57287 8.03145C1.50696 8.04424 1.50696 8.16029 1.57287 8.17309C2.35527 8.3247 4.05793 8.73719 4.89494 9.57421C5.73196 10.4112 6.14439 12.1138 6.29602 12.8963C6.30879 12.9621 6.42487 12.9621 6.43764 12.8963C6.58926 12.1138 7.0017 10.4112 7.83872 9.57421C8.67574 8.73719 10.3783 8.3247 11.1608 8.17309C11.2267 8.16029 11.2267 8.04424 11.1608 8.03145C10.3783 7.87984 8.67574 7.46742 7.83872 6.6304C7.0017 5.79339 6.58926 4.09074 6.43764 3.30834Z"
                              fill="#045DC3"
                            />
                          </svg>
                        ),
                        text: "code with ai",
                      },
                      {
                        icon: (
                          <svg
                            className="size-5 sm:size-7!"
                            viewBox="0 0 21 21"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M3.42623 17.1344C2.95506 17.1344 2.55171 16.9667 2.21618 16.6311C1.88065 16.2956 1.71289 15.8923 1.71289 15.4211V5.14107C1.71289 4.6699 1.88065 4.26656 2.21618 3.93103C2.55171 3.5955 2.95506 3.42773 3.42623 3.42773H17.1329C17.6041 3.42773 18.0074 3.5955 18.343 3.93103C18.6785 4.26656 18.8463 4.6699 18.8463 5.14107V15.4211C18.8463 15.8923 18.6785 16.2956 18.343 16.6311C18.0074 16.9667 17.6041 17.1344 17.1329 17.1344H3.42623ZM3.42623 15.4211H12.4212V12.4228H3.42623V15.4211ZM14.1346 15.4211H17.1329V7.71108H14.1346V15.4211ZM3.42623 10.7094H12.4212V7.71108H3.42623V10.7094Z"
                              fill="#045DC3"
                            />
                          </svg>
                        ),
                        text: "Launch Website",
                      },
                      {
                        icon: (
                          <svg
                            className="size-5 sm:size-7!"
                            viewBox="0 0 28 28"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M13.7064 2.28516C7.40787 2.28516 2.28418 7.40884 2.28418 13.7074C2.28418 20.006 7.40787 25.1296 13.7064 25.1296C20.005 25.1296 25.1287 20.0047 25.1287 13.7074C25.1287 7.41005 20.0037 2.28516 13.7064 2.28516ZM3.43728 13.7074C3.43728 12.2183 3.75638 10.8053 4.32689 9.5277L9.22576 22.9491C5.8003 21.2848 3.43728 17.7722 3.43728 13.7074ZM13.7064 23.9777C12.6984 23.9777 11.7254 23.8303 10.8055 23.5595L13.8866 14.6067L17.0424 23.2549C17.063 23.3057 17.0883 23.3528 17.1162 23.3963C16.0489 23.7722 14.9019 23.979 13.7064 23.979V23.9777ZM15.1219 8.89193C15.7395 8.8593 16.2966 8.79402 16.2966 8.79402C16.8503 8.72875 16.7849 7.9153 16.2314 7.94793C16.2314 7.94793 14.5682 8.07847 13.4937 8.07847C12.4845 8.07847 10.7886 7.94793 10.7886 7.94793C10.235 7.9153 10.1698 8.76139 10.7233 8.79402C10.7233 8.79402 11.2467 8.8593 11.8003 8.89193L13.4007 13.2759L11.1524 20.0156L7.41271 8.89193C8.03157 8.8593 8.58757 8.79402 8.58757 8.79402C9.14115 8.72875 9.07467 7.9153 8.5223 7.94793C8.5223 7.94793 6.85912 8.07847 5.78579 8.07847C5.5936 8.07847 5.36637 8.07363 5.12463 8.06639C6.96186 5.27911 10.119 3.43825 13.7064 3.43825C16.38 3.43825 18.8145 4.46082 20.6408 6.13488C20.596 6.13245 20.5537 6.12641 20.5078 6.12641C19.4985 6.12641 18.7829 7.00515 18.7829 7.94914C18.7829 8.79523 19.2713 9.51199 19.7922 10.3581C20.1826 11.0422 20.6384 11.921 20.6384 13.1901C20.6384 14.0688 20.2999 15.0889 19.8575 16.5104L18.8325 19.9322L15.1219 8.89313V8.89193ZM22.7173 8.78072C23.5187 10.2433 23.9756 11.9221 23.9756 13.7074C23.9756 17.4967 21.922 20.8037 18.8688 22.5841L22.0054 13.5152C22.5916 12.0503 22.7862 10.879 22.7862 9.83713C22.7862 9.45881 22.7608 9.10829 22.7173 8.78072Z"
                              fill="#045DC3"
                            />
                          </svg>
                        ),
                        text: "Wordpress sites",
                      },
                      {
                        icon: (
                          <svg
                            className="size-5 sm:size-7!"
                            viewBox="0 0 21 21"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M4.28365 18.8475C3.81248 18.8475 3.40913 18.6797 3.07361 18.3442C2.73808 18.0086 2.57031 17.6053 2.57031 17.1341V6.8541C2.57031 6.38293 2.73808 5.97958 3.07361 5.64406C3.40913 5.30853 3.81248 5.14076 4.28365 5.14076H5.99699C5.99699 3.95571 6.41461 2.94555 7.24986 2.1103C8.08511 1.27505 9.09527 0.857422 10.2803 0.857422C11.4654 0.857422 12.4755 1.27505 13.3108 2.1103C14.146 2.94555 14.5637 3.95571 14.5637 5.14076H16.277C16.7482 5.14076 17.1515 5.30853 17.487 5.64406C17.8226 5.97958 17.9903 6.38293 17.9903 6.8541V17.1341C17.9903 17.6053 17.8226 18.0086 17.487 18.3442C17.1515 18.6797 16.7482 18.8475 16.277 18.8475H4.28365ZM4.28365 17.1341H16.277V6.8541H4.28365V17.1341ZM10.2803 11.9941C11.4654 11.9941 12.4755 11.5765 13.3108 10.7412C14.146 9.90598 14.5637 8.89583 14.5637 7.71077H12.8503C12.8503 8.42466 12.6005 9.03146 12.1007 9.53119C11.601 10.0309 10.9942 10.2808 10.2803 10.2808C9.56644 10.2808 8.95963 10.0309 8.45991 9.53119C7.96018 9.03146 7.71032 8.42466 7.71032 7.71077H5.99699C5.99699 8.89583 6.41461 9.90598 7.24986 10.7412C8.08511 11.5765 9.09527 11.9941 10.2803 11.9941ZM7.71032 5.14076H12.8503C12.8503 4.42687 12.6005 3.82007 12.1007 3.32034C11.601 2.82062 10.9942 2.57076 10.2803 2.57076C9.56644 2.57076 8.95963 2.82062 8.45991 3.32034C7.96018 3.82007 7.71032 4.42687 7.71032 5.14076Z"
                              fill="#045DC3"
                            />
                          </svg>
                        ),
                        text: "Selling Online",
                      },
                      {
                        icon: (
                          <svg
                            className="size-5 sm:size-7!"
                            viewBox="0 0 14 14"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M2.2848 11.423C1.97069 11.423 1.70179 11.3111 1.47811 11.0874C1.25442 10.8637 1.14258 10.5948 1.14258 10.2807V3.42738C1.14258 3.11327 1.25442 2.84437 1.47811 2.62068C1.70179 2.397 1.97069 2.28516 2.2848 2.28516H11.4226C11.7367 2.28516 12.0056 2.397 12.2293 2.62068C12.453 2.84437 12.5648 3.11327 12.5648 3.42738V10.2807C12.5648 10.5948 12.453 10.8637 12.2293 11.0874C12.0056 11.3111 11.7367 11.423 11.4226 11.423H2.2848ZM6.8537 7.42517L2.2848 4.56961V10.2807H11.4226V4.56961L6.8537 7.42517ZM6.8537 6.28294L11.4226 3.42738H2.2848L6.8537 6.28294ZM2.2848 4.56961V3.42738V10.2807V4.56961Z"
                              fill="#045DC3"
                            />
                          </svg>
                        ),
                        text: "Email Campaigns",
                      },
                      {
                        icon: (
                          <svg
                            className="size-5 sm:size-7!"
                            viewBox="0 0 14 14"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M10.7819 1.57251C10.7669 1.50708 10.6399 1.50708 10.6249 1.57251C10.5256 2.00528 10.3233 2.67394 9.96744 3.02976C9.61168 3.38557 8.94302 3.58794 8.5102 3.68717C8.44478 3.70218 8.44478 3.82923 8.5102 3.84424C8.94302 3.94347 9.61168 4.14583 9.96744 4.50165C10.3233 4.85746 10.5256 5.52612 10.6249 5.95889C10.6399 6.02433 10.7669 6.02433 10.7819 5.95889C10.8811 5.52612 11.0836 4.85746 11.4394 4.50165C11.7952 4.14583 12.4638 3.94347 12.8966 3.84424C12.9621 3.82923 12.9621 3.70218 12.8966 3.68717C12.4638 3.58794 11.7952 3.38557 11.4394 3.02976C11.0836 2.67394 10.8811 2.00528 10.7819 1.57251ZM6.43764 3.30834C6.42487 3.24242 6.30879 3.24242 6.29602 3.30834C6.14439 4.09074 5.73196 5.79339 4.89494 6.6304C4.05793 7.46742 2.35527 7.87984 1.57287 8.03145C1.50696 8.04424 1.50696 8.16029 1.57287 8.17309C2.35527 8.3247 4.05793 8.73719 4.89494 9.57421C5.73196 10.4112 6.14439 12.1138 6.29602 12.8963C6.30879 12.9621 6.42487 12.9621 6.43764 12.8963C6.58926 12.1138 7.0017 10.4112 7.83872 9.57421C8.67574 8.73719 10.3783 8.3247 11.1608 8.17309C11.2267 8.16029 11.2267 8.04424 11.1608 8.03145C10.3783 7.87984 8.67574 7.46742 7.83872 6.6304C7.0017 5.79339 6.58926 4.09074 6.43764 3.30834Z"
                              fill="#045DC3"
                            />
                          </svg>
                        ),
                        text: "code with ai",
                      },
                      {
                        icon: (
                          <svg
                            className="size-5 sm:size-7!"
                            viewBox="0 0 21 21"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M3.42623 17.1344C2.95506 17.1344 2.55171 16.9667 2.21618 16.6311C1.88065 16.2956 1.71289 15.8923 1.71289 15.4211V5.14107C1.71289 4.6699 1.88065 4.26656 2.21618 3.93103C2.55171 3.5955 2.95506 3.42773 3.42623 3.42773H17.1329C17.6041 3.42773 18.0074 3.5955 18.343 3.93103C18.6785 4.26656 18.8463 4.6699 18.8463 5.14107V15.4211C18.8463 15.8923 18.6785 16.2956 18.343 16.6311C18.0074 16.9667 17.6041 17.1344 17.1329 17.1344H3.42623ZM3.42623 15.4211H12.4212V12.4228H3.42623V15.4211ZM14.1346 15.4211H17.1329V7.71108H14.1346V15.4211ZM3.42623 10.7094H12.4212V7.71108H3.42623V10.7094Z"
                              fill="#045DC3"
                            />
                          </svg>
                        ),
                        text: "Launch Website",
                      },
                      {
                        icon: (
                          <svg
                            className="size-5 sm:size-7!"
                            viewBox="0 0 28 28"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M13.7064 2.28516C7.40787 2.28516 2.28418 7.40884 2.28418 13.7074C2.28418 20.006 7.40787 25.1296 13.7064 25.1296C20.005 25.1296 25.1287 20.0047 25.1287 13.7074C25.1287 7.41005 20.0037 2.28516 13.7064 2.28516ZM3.43728 13.7074C3.43728 12.2183 3.75638 10.8053 4.32689 9.5277L9.22576 22.9491C5.8003 21.2848 3.43728 17.7722 3.43728 13.7074ZM13.7064 23.9777C12.6984 23.9777 11.7254 23.8303 10.8055 23.5595L13.8866 14.6067L17.0424 23.2549C17.063 23.3057 17.0883 23.3528 17.1162 23.3963C16.0489 23.7722 14.9019 23.979 13.7064 23.979V23.9777ZM15.1219 8.89193C15.7395 8.8593 16.2966 8.79402 16.2966 8.79402C16.8503 8.72875 16.7849 7.9153 16.2314 7.94793C16.2314 7.94793 14.5682 8.07847 13.4937 8.07847C12.4845 8.07847 10.7886 7.94793 10.7886 7.94793C10.235 7.9153 10.1698 8.76139 10.7233 8.79402C10.7233 8.79402 11.2467 8.8593 11.8003 8.89193L13.4007 13.2759L11.1524 20.0156L7.41271 8.89193C8.03157 8.8593 8.58757 8.79402 8.58757 8.79402C9.14115 8.72875 9.07467 7.9153 8.5223 7.94793C8.5223 7.94793 6.85912 8.07847 5.78579 8.07847C5.5936 8.07847 5.36637 8.07363 5.12463 8.06639C6.96186 5.27911 10.119 3.43825 13.7064 3.43825C16.38 3.43825 18.8145 4.46082 20.6408 6.13488C20.596 6.13245 20.5537 6.12641 20.5078 6.12641C19.4985 6.12641 18.7829 7.00515 18.7829 7.94914C18.7829 8.79523 19.2713 9.51199 19.7922 10.3581C20.1826 11.0422 20.6384 11.921 20.6384 13.1901C20.6384 14.0688 20.2999 15.0889 19.8575 16.5104L18.8325 19.9322L15.1219 8.89313V8.89193ZM22.7173 8.78072C23.5187 10.2433 23.9756 11.9221 23.9756 13.7074C23.9756 17.4967 21.922 20.8037 18.8688 22.5841L22.0054 13.5152C22.5916 12.0503 22.7862 10.879 22.7862 9.83713C22.7862 9.45881 22.7608 9.10829 22.7173 8.78072Z"
                              fill="#045DC3"
                            />
                          </svg>
                        ),
                        text: "Wordpress Sites",
                      },
                      {
                        icon: (
                          <svg
                            className="size-5 sm:size-7!"
                            viewBox="0 0 21 21"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M4.28365 18.8475C3.81248 18.8475 3.40913 18.6797 3.07361 18.3442C2.73808 18.0086 2.57031 17.6053 2.57031 17.1341V6.8541C2.57031 6.38293 2.73808 5.97958 3.07361 5.64406C3.40913 5.30853 3.81248 5.14076 4.28365 5.14076H5.99699C5.99699 3.95571 6.41461 2.94555 7.24986 2.1103C8.08511 1.27505 9.09527 0.857422 10.2803 0.857422C11.4654 0.857422 12.4755 1.27505 13.3108 2.1103C14.146 2.94555 14.5637 3.95571 14.5637 5.14076H16.277C16.7482 5.14076 17.1515 5.30853 17.487 5.64406C17.8226 5.97958 17.9903 6.38293 17.9903 6.8541V17.1341C17.9903 17.6053 17.8226 18.0086 17.487 18.3442C17.1515 18.6797 16.7482 18.8475 16.277 18.8475H4.28365ZM4.28365 17.1341H16.277V6.8541H4.28365V17.1341ZM10.2803 11.9941C11.4654 11.9941 12.4755 11.5765 13.3108 10.7412C14.146 9.90598 14.5637 8.89583 14.5637 7.71077H12.8503C12.8503 8.42466 12.6005 9.03146 12.1007 9.53119C11.601 10.0309 10.9942 10.2808 10.2803 10.2808C9.56644 10.2808 8.95963 10.0309 8.45991 9.53119C7.96018 9.03146 7.71032 8.42466 7.71032 7.71077H5.99699C5.99699 8.89583 6.41461 9.90598 7.24986 10.7412C8.08511 11.5765 9.09527 11.9941 10.2803 11.9941ZM7.71032 5.14076H12.8503C12.8503 4.42687 12.6005 3.82007 12.1007 3.32034C11.601 2.82062 10.9942 2.57076 10.2803 2.57076C9.56644 2.57076 8.95963 2.82062 8.45991 3.32034C7.96018 3.82007 7.71032 4.42687 7.71032 5.14076Z"
                              fill="#045DC3"
                            />
                          </svg>
                        ),
                        text: "Selling Online",
                      },
                      {
                        icon: (
                          <svg
                            className="size-5 sm:size-7!"
                            viewBox="0 0 14 14"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M2.2848 11.423C1.97069 11.423 1.70179 11.3111 1.47811 11.0874C1.25442 10.8637 1.14258 10.5948 1.14258 10.2807V3.42738C1.14258 3.11327 1.25442 2.84437 1.47811 2.62068C1.70179 2.397 1.97069 2.28516 2.2848 2.28516H11.4226C11.7367 2.28516 12.0056 2.397 12.2293 2.62068C12.453 2.84437 12.5648 3.11327 12.5648 3.42738V10.2807C12.5648 10.5948 12.453 10.8637 12.2293 11.0874C12.0056 11.3111 11.7367 11.423 11.4226 11.423H2.2848ZM6.8537 7.42517L2.2848 4.56961V10.2807H11.4226V4.56961L6.8537 7.42517ZM6.8537 6.28294L11.4226 3.42738H2.2848L6.8537 6.28294ZM2.2848 4.56961V3.42738V10.2807V4.56961Z"
                              fill="#045DC3"
                            />
                          </svg>
                        ),
                        text: "Email Campaigns",
                      },
                    ]}
                    className="h-full w-full"
                  />
                </div>
              </div>

              <Image
                width={1290}
                height={987}
                src="/revamp/home/newhero.webp"
                alt="Illustration of a woman showcasing web hosting services"
                className="object-contain h-full sm:h-[85%] xl:h-full xl:object-cover relative z-15"
                priority
                loading="eager"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export function StatCard() {
  // Mock data for the avatar stack
  const avatars = [
    { id: 1, src: "/revamp/home/review1.png", alt: "User 1" },
    { id: 2, label: "R", bgColor: "bg-amber-900" }, // For the letter 'R' avatar
    { id: 3, src: "/revamp/home/review2.png", alt: "User 2" }, // Placeholder for the green badge/avatar
    { id: 4, src: "/revamp/home/review3.png", alt: "User 3" },
  ];

  return (
    <div className="p-2 sm:p-4 lg:p-1 xl:p-4 2xl:pt-8 bg-[#FAFAFA] rounded-2xl  border border-gray-100 flex flex-col gap-3 sm:gap-6 items-center text-center mr-9 sm:mr-16 lg:mr-10">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-8 w-full xl:mb-2 2xl:mb-6">
        {/* Clients Served */}
        <div className="flex flex-col text-center items-center">
          <span className="text-[4vw] lg:text-[2.2vw]  font-bold text-gray-800 tracking-tight">
            <CountUp
              end={HeroData.hero.stats["clients-served"].value}
              duration={2}
            />
            {HeroData.hero.stats["clients-served"].unit}+
          </span>
          <span className="text-[8px] sm:text-sm lg:text-xs xl:text-sm font-medium text-gray-600 xl:mt-2 leading-tight max-w-[100px]">
            Clients <br />
            Served
          </span>
        </div>

        {/* Service Delivered */}
        <div className="flex flex-col items-center">
          <span className="text-[4vw] lg:text-[2.2vw] font-bold text-gray-800 tracking-tight">
            <CountUp
              end={HeroData.hero.stats["websites-hosted"].value}
              duration={2}
            />
            {HeroData.hero.stats["websites-hosted"].unit}+
          </span>
          <span className="text-[8px] sm:text-sm lg:text-xs xl:text-sm font-medium text-gray-600 xl:mt-2 leading-tight max-w-[100px]">
            Service <br /> Delivered
          </span>
        </div>
      </div>

      {/* Reviews & Avatars Section */}
      <div className="relative pt-3 sm:pt-3 pb-1 sm:pb-2 xl:pb-2 px-2 sm:px-4 2xl:px-6 bg-white border border-gray-100 rounded-full  flex items-center justify-center ">
        {/* Google Rating Floating Badge */}
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-white border border-gray-100 rounded-full px-2 sm:px-3 sm;py-0.5 flex items-center gap-1.5 shadow-sm whitespace-nowrap">
          {/* Google Logo Icon */}
          <svg className="size-2 sm:size-3.5" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
          {/* 5 Stars */}
          <div className="flex text-amber-400 text-xs">
            {"★★★★⯨".split("").map((star, i) => (
              <span key={i}>{star}</span>
            ))}
          </div>
        </div>

        {/* Avatar Group Layout */}
        <div className="flex -space-x-3 items-center">
          {avatars.map((avatar) => (
            <div
              key={avatar.id}
              className="relative size-6  sm:size-10 lg:size-7 xl:size-10 rounded-full border-2 border-white overflow-hidden shadow-sm flex-shrink-0"
            >
              {avatar.src ? (
                <img
                  src={avatar.src}
                  alt={avatar.alt}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div
                  className={`w-full h-full flex items-center justify-center text-white text-sm font-bold ${avatar.bgColor}`}
                >
                  {avatar.label}
                </div>
              )}
            </div>
          ))}

          {/* Final Rating Bubble */}
          <div className="size-6 sm:size-7 xl:size-11 bg-[#1570EF] rounded-full border-2 border-white flex items-center justify-center shadow-sm z-10 flex-shrink-0  sm:-ml-2">
            <span className="text-white text-[8px] sm:text-sm font-semibold">
              4.5
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewHero;