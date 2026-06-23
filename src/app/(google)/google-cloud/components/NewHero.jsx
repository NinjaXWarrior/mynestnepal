"use client";

import "@/components/css/main.css";
import Button from "@/components/reusables/Button";
import Modal from "@/components/reusables/Modal";
import Image from "next/image";
import { useState } from "react";
import "./NewHero.css";

function NewHero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("gsuite");

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="grid grid-cols-1 xl:grid-cols-10 gap-6 items-center container my-8">
        <div className="xl:col-span-5">
          <div className="flex flex-col justify-center w-full h-full">
            <p className={"pb-5 font-medium leading-4 text-xs "}>
              <span className="bg-[#4385F324] px-3 py-2 rounded-full">
                <span className="text-[#393939]">
                Google Cloud Console Service in Nepal
                </span>
              </span>
            </p>
            <h1
              className={
                "font-bold sm:font-bold text-[22px] sm:text-3xl md:text-5xl sm:leading-[44px] md:leading-[50px] max-w-xl "
              }
            >
            Scale Your Business Infrastructure with  {" "}
              <br className="hidden xl:block" /> Google Cloud Console in Nepal
            </h1>
            <p
              className={
                "text-[#242424] leading-6 sm:leading-7 text-sm sm:text-lg pt-[10px] sm:pt-[18px] lg:max-w-xl "
              }
            >
              Optimize your cloud infrastructure in Nepal with the Google Cloud Console for seamless management and scaling, with 24/7 local support from Nest Nepal. 
            </p>
            <ul
              className={
                "flex flex-col gap-4 text-[16px] leading-5 tracking-wider text-[#242424] pt-6 pb-5 lg:max-w-2xl "
              }
            >
              <li className="flex gap-x-1.5 items-center">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M8 16C10.1217 16 12.1566 15.1571 13.6569 13.6569C15.1571 12.1566 16 10.1217 16 8C16 5.87827 15.1571 3.84344 13.6569 2.34315C12.1566 0.842855 10.1217 0 8 0C5.87827 0 3.84344 0.842855 2.34315 2.34315C0.842855 3.84344 0 5.87827 0 8C0 10.1217 0.842855 12.1566 2.34315 13.6569C3.84344 15.1571 5.87827 16 8 16ZM11.707 6.707C11.8892 6.5184 11.99 6.2658 11.9877 6.0036C11.9854 5.7414 11.8802 5.49059 11.6948 5.30518C11.5094 5.11977 11.2586 5.0146 10.9964 5.01233C10.7342 5.01005 10.4816 5.11084 10.293 5.293L7 8.586L5.707 7.293C5.5184 7.11084 5.2658 7.01005 5.0036 7.01233C4.7414 7.0146 4.49059 7.11977 4.30518 7.30518C4.11977 7.49059 4.0146 7.7414 4.01233 8.0036C4.01005 8.2658 4.11084 8.5184 4.293 8.707L6.293 10.707C6.48053 10.8945 6.73484 10.9998 7 10.9998C7.26516 10.9998 7.51947 10.8945 7.707 10.707L11.707 6.707Z"
                    fill="#4285F4"
                  />
                </svg>
               Unified Cloud Management 
              </li>
              <li className="flex gap-x-1.5 items-center">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M8 16C10.1217 16 12.1566 15.1571 13.6569 13.6569C15.1571 12.1566 16 10.1217 16 8C16 5.87827 15.1571 3.84344 13.6569 2.34315C12.1566 0.842855 10.1217 0 8 0C5.87827 0 3.84344 0.842855 2.34315 2.34315C0.842855 3.84344 0 5.87827 0 8C0 10.1217 0.842855 12.1566 2.34315 13.6569C3.84344 15.1571 5.87827 16 8 16ZM11.707 6.707C11.8892 6.5184 11.99 6.2658 11.9877 6.0036C11.9854 5.7414 11.8802 5.49059 11.6948 5.30518C11.5094 5.11977 11.2586 5.0146 10.9964 5.01233C10.7342 5.01005 10.4816 5.11084 10.293 5.293L7 8.586L5.707 7.293C5.5184 7.11084 5.2658 7.01005 5.0036 7.01233C4.7414 7.0146 4.49059 7.11977 4.30518 7.30518C4.11977 7.49059 4.0146 7.7414 4.01233 8.0036C4.01005 8.2658 4.11084 8.5184 4.293 8.707L6.293 10.707C6.48053 10.8945 6.73484 10.9998 7 10.9998C7.26516 10.9998 7.51947 10.8945 7.707 10.707L11.707 6.707Z"
                    fill="#4285F4"
                  />
                </svg>
                Real-time Resource Monitoring 
              </li>

              <li className="flex gap-x-1.5 items-center">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M8 16C10.1217 16 12.1566 15.1571 13.6569 13.6569C15.1571 12.1566 16 10.1217 16 8C16 5.87827 15.1571 3.84344 13.6569 2.34315C12.1566 0.842855 10.1217 0 8 0C5.87827 0 3.84344 0.842855 2.34315 2.34315C0.842855 3.84344 0 5.87827 0 8C0 10.1217 0.842855 12.1566 2.34315 13.6569C3.84344 15.1571 5.87827 16 8 16ZM11.707 6.707C11.8892 6.5184 11.99 6.2658 11.9877 6.0036C11.9854 5.7414 11.8802 5.49059 11.6948 5.30518C11.5094 5.11977 11.2586 5.0146 10.9964 5.01233C10.7342 5.01005 10.4816 5.11084 10.293 5.293L7 8.586L5.707 7.293C5.5184 7.11084 5.2658 7.01005 5.0036 7.01233C4.7414 7.0146 4.49059 7.11977 4.30518 7.30518C4.11977 7.49059 4.0146 7.7414 4.01233 8.0036C4.01005 8.2658 4.11084 8.5184 4.293 8.707L6.293 10.707C6.48053 10.8945 6.73484 10.9998 7 10.9998C7.26516 10.9998 7.51947 10.8945 7.707 10.707L11.707 6.707Z"
                    fill="#4285F4"
                  />
                </svg>
                Multi-Project Administration 
              </li>
            </ul>
            <div className="flex flex-col sm:flex-row mt-3 gap-3 sm:gap-6">
              <Button
                aria-label="Call now at +977-9815-1111-99"
                href="tel:+977-9815-1111-99"
                className="bg-[#2C77F4] text-white"
              >
 Check Details 
              </Button>

              <Button
                aria-label="Get a quotation"
                variant="outline"
                className=""
                onClick={() => setIsModalOpen(true)}
              >
                Get a quotation
              </Button>
            </div>
          </div>
        </div>
        <div className="hidden h-fit w-fit xl:flex items-start col-span-5 relative">
          <div className="absolute -translate-y-1/2 -translate-x-1/2 size-14 flex justify-center items-center bg-[#FAB109] rounded-full">
            <svg
              width="24"
              height="26"
              viewBox="0 0 24 26"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M17.7164 0.990503C18.0103 1.02072 18.283 1.15777 18.4826 1.37567C18.6823 1.59356 18.795 1.87715 18.7994 2.17264L18.7934 2.31393L18.6702 3.51417L19.8705 3.63736C20.7889 3.73158 21.6366 4.17319 22.2402 4.87185C22.8437 5.57051 23.1575 6.47341 23.1173 7.39579L23.1016 7.60765L21.6233 22.0105C21.5291 22.9289 21.0875 23.7767 20.3888 24.3802C19.6902 24.9838 18.7873 25.2975 17.8649 25.2573L17.653 25.2416L3.25018 23.7634C2.33174 23.6691 1.48402 23.2275 0.880458 22.5289C0.276901 21.8302 -0.0368656 20.9273 0.00335737 20.0049L0.0190377 19.7931L1.49733 5.39021C1.59154 4.47177 2.03316 3.62405 2.73182 3.02049C3.43048 2.41693 4.33337 2.10317 5.25576 2.14339L5.46761 2.15907L6.66785 2.28226L6.79104 1.08202C6.82278 0.776143 6.97012 0.493924 7.20296 0.293031C7.43579 0.0921385 7.73655 -0.0122654 8.04378 0.00115139C8.35101 0.0145682 8.64153 0.144793 8.85596 0.365218C9.0704 0.585644 9.19258 0.879632 9.19753 1.18712L9.19152 1.32841L9.06833 2.52864L16.2698 3.26779L16.3929 2.06755C16.4256 1.74923 16.5834 1.45692 16.8316 1.25494C17.0798 1.05295 17.3981 0.957831 17.7164 0.990503ZM20.4548 9.76174L3.65142 8.03707L2.46571 19.5894C2.37886 20.4355 2.77058 21.1804 3.35724 21.3377L3.49656 21.3629L17.8994 22.8412C18.5151 22.9044 19.0881 22.3203 19.2409 21.5052L19.269 21.314L20.4548 9.76174Z"
                fill="#FCFDFF"
              />
            </svg>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 size-18 bg-white flex justify-center items-center rounded-full">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="50"
              viewBox="0 0 24 24"
              width="50"
            >
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
              <path d="M1 1h22v22H1z" fill="none" />
            </svg>
          </div>
          <div className="absolute right-10 -bottom-0 translate-y-1/2 -translate-x-1/2 size-14 green-gradient flex justify-center items-center rounded-full">
            <svg
              width="45"
              height="51"
              viewBox="0 0 45 51"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M22.8223 3.21096C22.6568 2.95462 22.3964 2.77432 22.0982 2.70956C21.9512 2.6762 21.7991 2.67198 21.6505 2.69713L15.9768 3.72812C15.6759 3.78281 15.409 3.9548 15.2348 4.20628C15.0607 4.45775 14.9936 4.7681 15.0483 5.06905C15.103 5.37 15.275 5.6369 15.5265 5.81103C15.7779 5.98517 16.0883 6.05227 16.3892 5.99758L19.3282 5.46353L14.1377 12.9593L9.72394 9.8931C9.59913 9.80592 9.45829 9.7443 9.30954 9.71182C9.16079 9.67934 9.00709 9.67663 8.85729 9.70385C8.70749 9.73107 8.56456 9.78768 8.43676 9.87042C8.30895 9.95316 8.19878 10.0604 8.11262 10.1859L2.54141 18.2315C2.45422 18.3563 2.39261 18.4971 2.36013 18.6459C2.32764 18.7946 2.32494 18.9483 2.35216 19.0981C2.37938 19.2479 2.43599 19.3909 2.51872 19.5187C2.60146 19.6465 2.70868 19.7566 2.83421 19.8428C2.95902 19.93 3.09987 19.9916 3.24861 20.0241C3.39736 20.0566 3.55106 20.0593 3.70086 20.0321C3.85066 20.0048 3.99359 19.9482 4.1214 19.8655C4.2492 19.7828 4.35937 19.6755 4.44553 19.55L9.35542 12.4451L13.7691 15.5114C13.894 15.5986 14.0348 15.6602 14.1835 15.6927C14.3323 15.7251 14.486 15.7278 14.6358 15.7006C14.7856 15.6734 14.9285 15.6168 15.0563 15.5341C15.1841 15.4513 15.2943 15.3441 15.3805 15.2186L21.2189 6.77277L21.7529 9.71173C21.8076 10.0127 21.9796 10.2796 22.2311 10.4537C22.4826 10.6278 22.7929 10.6949 23.0939 10.6403C23.3948 10.5856 23.6617 10.4136 23.8359 10.1621C24.01 9.91063 24.0771 9.60028 24.0224 9.29933L22.9914 3.62567C22.9627 3.47771 22.9052 3.33682 22.8223 3.21096Z"
                fill="white"
              />
              <rect
                x="3.71094"
                y="27.0566"
                width="10.5182"
                height="23.8044"
                rx="2.70085"
                transform="rotate(-10.2991 3.71094 27.0566)"
                fill="white"
              />
              <rect
                x="15.793"
                y="19.2345"
                width="10.5182"
                height="29.3403"
                rx="2.70085"
                transform="rotate(-10.2991 15.793 19.2345)"
                fill="white"
              />
              <rect
                x="26.8867"
                y="5.96567"
                width="10.5182"
                height="40.4122"
                rx="2.70085"
                transform="rotate(-10.2991 26.8867 5.96567)"
                fill="white"
              />
            </svg>
          </div>
          <div className="absolute -right-10 -top-0 -translate-y-1/2 translate-x-1/2 size-14  rounded-full">
            <svg
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 65 65"
            >
              <mask
                id="maskme"
                style={{ maskType: "alpha" }}
                maskUnits="userSpaceOnUse"
                x="0"
                y="0"
                width="65"
                height="65"
              >
                <path
                  d="M32.447 0c.68 0 1.273.465 1.439 1.125a38.904 38.904 0 001.999 5.905c2.152 5 5.105 9.376 8.854 13.125 3.751 3.75 8.126 6.703 13.125 8.855a38.98 38.98 0 005.906 1.999c.66.166 1.124.758 1.124 1.438 0 .68-.464 1.273-1.125 1.439a38.902 38.902 0 00-5.905 1.999c-5 2.152-9.375 5.105-13.125 8.854-3.749 3.751-6.702 8.126-8.854 13.125a38.973 38.973 0 00-2 5.906 1.485 1.485 0 01-1.438 1.124c-.68 0-1.272-.464-1.438-1.125a38.913 38.913 0 00-2-5.905c-2.151-5-5.103-9.375-8.854-13.125-3.75-3.749-8.125-6.702-13.125-8.854a38.973 38.973 0 00-5.905-2A1.485 1.485 0 010 32.448c0-.68.465-1.272 1.125-1.438a38.903 38.903 0 005.905-2c5-2.151 9.376-5.104 13.125-8.854 3.75-3.749 6.703-8.125 8.855-13.125a38.972 38.972 0 001.999-5.905A1.485 1.485 0 0132.447 0z"
                  fill="#000"
                />
                <path
                  d="M32.447 0c.68 0 1.273.465 1.439 1.125a38.904 38.904 0 001.999 5.905c2.152 5 5.105 9.376 8.854 13.125 3.751 3.75 8.126 6.703 13.125 8.855a38.98 38.98 0 005.906 1.999c.66.166 1.124.758 1.124 1.438 0 .68-.464 1.273-1.125 1.439a38.902 38.902 0 00-5.905 1.999c-5 2.152-9.375 5.105-13.125 8.854-3.749 3.751-6.702 8.126-8.854 13.125a38.973 38.973 0 00-2 5.906 1.485 1.485 0 01-1.438 1.124c-.68 0-1.272-.464-1.438-1.125a38.913 38.913 0 00-2-5.905c-2.151-5-5.103-9.375-8.854-13.125-3.75-3.749-8.125-6.702-13.125-8.854a38.973 38.973 0 00-5.905-2A1.485 1.485 0 010 32.448c0-.68.465-1.272 1.125-1.438a38.903 38.903 0 005.905-2c5-2.151 9.376-5.104 13.125-8.854 3.75-3.749 6.703-8.125 8.855-13.125a38.972 38.972 0 001.999-5.905A1.485 1.485 0 0132.447 0z"
                  fill="url(#prefix__paint0_linear_2001_67)"
                />
              </mask>
              <g mask="url(#maskme)">
                <g filter="url(#prefix__filter0_f_2001_67)">
                  <path
                    d="M-5.859 50.734c7.498 2.663 16.116-2.33 19.249-11.152 3.133-8.821-.406-18.131-7.904-20.794-7.498-2.663-16.116 2.33-19.25 11.151-3.132 8.822.407 18.132 7.905 20.795z"
                    fill="#FFE432"
                  />
                </g>
                <g filter="url(#prefix__filter1_f_2001_67)">
                  <path
                    d="M27.433 21.649c10.3 0 18.651-8.535 18.651-19.062 0-10.528-8.35-19.062-18.651-19.062S8.78-7.94 8.78 2.587c0 10.527 8.35 19.062 18.652 19.062z"
                    fill="#FC413D"
                  />
                </g>
                <g filter="url(#prefix__filter2_f_2001_67)">
                  <path
                    d="M20.184 82.608c10.753-.525 18.918-12.244 18.237-26.174-.68-13.93-9.95-24.797-20.703-24.271C6.965 32.689-1.2 44.407-.519 58.337c.681 13.93 9.95 24.797 20.703 24.271z"
                    fill="#00B95C"
                  />
                </g>
                <g filter="url(#prefix__filter3_f_2001_67)">
                  <path
                    d="M20.184 82.608c10.753-.525 18.918-12.244 18.237-26.174-.68-13.93-9.95-24.797-20.703-24.271C6.965 32.689-1.2 44.407-.519 58.337c.681 13.93 9.95 24.797 20.703 24.271z"
                    fill="#00B95C"
                  />
                </g>
                <g filter="url(#prefix__filter4_f_2001_67)">
                  <path
                    d="M30.954 74.181c9.014-5.485 11.427-17.976 5.389-27.9-6.038-9.925-18.241-13.524-27.256-8.04-9.015 5.486-11.428 17.977-5.39 27.902 6.04 9.924 18.242 13.523 27.257 8.038z"
                    fill="#00B95C"
                  />
                </g>
                <g filter="url(#prefix__filter5_f_2001_67)">
                  <path
                    d="M67.391 42.993c10.132 0 18.346-7.91 18.346-17.666 0-9.757-8.214-17.667-18.346-17.667s-18.346 7.91-18.346 17.667c0 9.757 8.214 17.666 18.346 17.666z"
                    fill="#3186FF"
                  />
                </g>
                <g filter="url(#prefix__filter6_f_2001_67)">
                  <path
                    d="M-13.065 40.944c9.33 7.094 22.959 4.869 30.442-4.972 7.483-9.84 5.987-23.569-3.343-30.663C4.704-1.786-8.924.439-16.408 10.28c-7.483 9.84-5.986 23.57 3.343 30.664z"
                    fill="#FBBC04"
                  />
                </g>
                <g filter="url(#prefix__filter7_f_2001_67)">
                  <path
                    d="M34.74 51.43c11.135 7.656 25.896 5.524 32.968-4.764 7.073-10.287 3.779-24.832-7.357-32.488C49.215 6.52 34.455 8.654 27.382 18.94c-7.072 10.288-3.779 24.833 7.357 32.49z"
                    fill="#3186FF"
                  />
                </g>
                <g filter="url(#prefix__filter8_f_2001_67)">
                  <path
                    d="M54.984-2.336c2.833 3.852-.808 11.34-8.131 16.727-7.324 5.387-15.557 6.631-18.39 2.78-2.833-3.853.807-11.342 8.13-16.728 7.324-5.387 15.558-6.631 18.39-2.78z"
                    fill="#749BFF"
                  />
                </g>
                <g filter="url(#prefix__filter9_f_2001_67)">
                  <path
                    d="M31.727 16.104C43.053 5.598 46.94-8.626 40.41-15.666c-6.53-7.04-21.006-4.232-32.332 6.274s-15.214 24.73-8.683 31.77c6.53 7.04 21.006 4.232 32.332-6.274z"
                    fill="#FC413D"
                  />
                </g>
                <g filter="url(#prefix__filter10_f_2001_67)">
                  <path
                    d="M8.51 53.838c6.732 4.818 14.46 5.55 17.262 1.636 2.802-3.915-.384-10.994-7.116-15.812-6.731-4.818-14.46-5.55-17.261-1.636-2.802 3.915.383 10.994 7.115 15.812z"
                    fill="#FFEE48"
                  />
                </g>
              </g>
              <defs>
                <filter
                  id="prefix__filter0_f_2001_67"
                  x="-19.824"
                  y="13.152"
                  width="39.274"
                  height="43.217"
                  filterUnits="userSpaceOnUse"
                  color-interpolation-filters="sRGB"
                >
                  <feFlood flood-opacity="0" result="BackgroundImageFix" />
                  <feBlend
                    in="SourceGraphic"
                    in2="BackgroundImageFix"
                    result="shape"
                  />
                  <feGaussianBlur
                    stdDeviation="2.46"
                    result="effect1_foregroundBlur_2001_67"
                  />
                </filter>
                <filter
                  id="prefix__filter1_f_2001_67"
                  x="-15.001"
                  y="-40.257"
                  width="84.868"
                  height="85.688"
                  filterUnits="userSpaceOnUse"
                  color-interpolation-filters="sRGB"
                >
                  <feFlood flood-opacity="0" result="BackgroundImageFix" />
                  <feBlend
                    in="SourceGraphic"
                    in2="BackgroundImageFix"
                    result="shape"
                  />
                  <feGaussianBlur
                    stdDeviation="11.891"
                    result="effect1_foregroundBlur_2001_67"
                  />
                </filter>
                <filter
                  id="prefix__filter2_f_2001_67"
                  x="-20.776"
                  y="11.927"
                  width="79.454"
                  height="90.916"
                  filterUnits="userSpaceOnUse"
                  color-interpolation-filters="sRGB"
                >
                  <feFlood flood-opacity="0" result="BackgroundImageFix" />
                  <feBlend
                    in="SourceGraphic"
                    in2="BackgroundImageFix"
                    result="shape"
                  />
                  <feGaussianBlur
                    stdDeviation="10.109"
                    result="effect1_foregroundBlur_2001_67"
                  />
                </filter>
                <filter
                  id="prefix__filter3_f_2001_67"
                  x="-20.776"
                  y="11.927"
                  width="79.454"
                  height="90.916"
                  filterUnits="userSpaceOnUse"
                  color-interpolation-filters="sRGB"
                >
                  <feFlood flood-opacity="0" result="BackgroundImageFix" />
                  <feBlend
                    in="SourceGraphic"
                    in2="BackgroundImageFix"
                    result="shape"
                  />
                  <feGaussianBlur
                    stdDeviation="10.109"
                    result="effect1_foregroundBlur_2001_67"
                  />
                </filter>
                <filter
                  id="prefix__filter4_f_2001_67"
                  x="-19.845"
                  y="15.459"
                  width="79.731"
                  height="81.505"
                  filterUnits="userSpaceOnUse"
                  color-interpolation-filters="sRGB"
                >
                  <feFlood flood-opacity="0" result="BackgroundImageFix" />
                  <feBlend
                    in="SourceGraphic"
                    in2="BackgroundImageFix"
                    result="shape"
                  />
                  <feGaussianBlur
                    stdDeviation="10.109"
                    result="effect1_foregroundBlur_2001_67"
                  />
                </filter>
                <filter
                  id="prefix__filter5_f_2001_67"
                  x="29.832"
                  y="-11.552"
                  width="75.117"
                  height="73.758"
                  filterUnits="userSpaceOnUse"
                  color-interpolation-filters="sRGB"
                >
                  <feFlood flood-opacity="0" result="BackgroundImageFix" />
                  <feBlend
                    in="SourceGraphic"
                    in2="BackgroundImageFix"
                    result="shape"
                  />
                  <feGaussianBlur
                    stdDeviation="9.606"
                    result="effect1_foregroundBlur_2001_67"
                  />
                </filter>
                <filter
                  id="prefix__filter6_f_2001_67"
                  x="-38.583"
                  y="-16.253"
                  width="78.135"
                  height="78.758"
                  filterUnits="userSpaceOnUse"
                  color-interpolation-filters="sRGB"
                >
                  <feFlood flood-opacity="0" result="BackgroundImageFix" />
                  <feBlend
                    in="SourceGraphic"
                    in2="BackgroundImageFix"
                    result="shape"
                  />
                  <feGaussianBlur
                    stdDeviation="8.706"
                    result="effect1_foregroundBlur_2001_67"
                  />
                </filter>
                <filter
                  id="prefix__filter7_f_2001_67"
                  x="8.107"
                  y="-5.966"
                  width="78.877"
                  height="77.539"
                  filterUnits="userSpaceOnUse"
                  color-interpolation-filters="sRGB"
                >
                  <feFlood flood-opacity="0" result="BackgroundImageFix" />
                  <feBlend
                    in="SourceGraphic"
                    in2="BackgroundImageFix"
                    result="shape"
                  />
                  <feGaussianBlur
                    stdDeviation="7.775"
                    result="effect1_foregroundBlur_2001_67"
                  />
                </filter>
                <filter
                  id="prefix__filter8_f_2001_67"
                  x="13.587"
                  y="-18.488"
                  width="56.272"
                  height="51.81"
                  filterUnits="userSpaceOnUse"
                  color-interpolation-filters="sRGB"
                >
                  <feFlood flood-opacity="0" result="BackgroundImageFix" />
                  <feBlend
                    in="SourceGraphic"
                    in2="BackgroundImageFix"
                    result="shape"
                  />
                  <feGaussianBlur
                    stdDeviation="6.957"
                    result="effect1_foregroundBlur_2001_67"
                  />
                </filter>
                <filter
                  id="prefix__filter9_f_2001_67"
                  x="-15.526"
                  y="-31.297"
                  width="70.856"
                  height="69.306"
                  filterUnits="userSpaceOnUse"
                  color-interpolation-filters="sRGB"
                >
                  <feFlood flood-opacity="0" result="BackgroundImageFix" />
                  <feBlend
                    in="SourceGraphic"
                    in2="BackgroundImageFix"
                    result="shape"
                  />
                  <feGaussianBlur
                    stdDeviation="5.876"
                    result="effect1_foregroundBlur_2001_67"
                  />
                </filter>
                <filter
                  id="prefix__filter10_f_2001_67"
                  x="-14.168"
                  y="20.964"
                  width="55.501"
                  height="51.571"
                  filterUnits="userSpaceOnUse"
                  color-interpolation-filters="sRGB"
                >
                  <feFlood flood-opacity="0" result="BackgroundImageFix" />
                  <feBlend
                    in="SourceGraphic"
                    in2="BackgroundImageFix"
                    result="shape"
                  />
                  <feGaussianBlur
                    stdDeviation="7.273"
                    result="effect1_foregroundBlur_2001_67"
                  />
                </filter>
                <linearGradient
                  id="prefix__paint0_linear_2001_67"
                  x1="18.447"
                  y1="43.42"
                  x2="52.153"
                  y2="15.004"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#4893FC" />
                  <stop offset=".27" stopColor="#4893FC" />
                  <stop offset=".777" stopColor="#969DFF" />
                  <stop offset="1" stopColor="#BD99FE" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div className={""}>
            <Image
              src="/revamp/google/google-cloud.webp"
              width={1390}
              height={745}
              alt="consultation"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default NewHero;
