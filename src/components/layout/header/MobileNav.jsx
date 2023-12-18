import MenuItem from "@/components/reusables/header/MenuItem";
import Link from "next/link";
import { useState } from "react";

function MobileNav({ ref, children, isActive, handleClick }) {
  const [isDomainActive, setIsDomainActive] = useState(false);

  const handleDomainClick = (event) => {
    // 👇️ toggle isActive state on click
    setIsDomainActive((current) => !current);
  };

  const [isHostingActive, setIsHostingActive] = useState(false);

  const handleHostingClick = (event) => {
    // 👇️ toggle isActive state on click
    setIsHostingActive((current) => !current);
  };

  const [isCloudActive, setIsCloudActive] = useState(false);

  const handleCloudClick = (event) => {
    // 👇️ toggle isActive state on click
    setIsCloudActive((current) => !current);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 h-full px-4 py-8 bg-white text-xl font-medium w-full md:w-[500px] z-50 transition duration-300 shadow-lg ${
          isActive ? "" : "-translate-x-full"
        }`}
        id="nav"
        ref={ref}
      >
        <div class="flex items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
            class="w-6 h-6 hidden"
            id="nav-go-back"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M15.75 19.5L8.25 12l7.5-7.5"
            ></path>
          </svg>

          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="green"
            class="w-6 h-6 ml-auto"
            id="nav-close-btn"
            onClick={handleClick}
          >
            <path
              fill-rule="evenodd"
              d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 01-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z"
              clip-rule="evenodd"
            ></path>
          </svg>
        </div>

        <ul class="flex gap-16 flex-col text-[#242424] mt-16">
          <li class="flex items-center gap-8 md:gap-16">
            <button
              class="flex items-center w-full capitalize font-medium"
              type="button"
              id="mobile-menu-opener"
              onClick={handleDomainClick}
            >
              domains
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="rgb(59 130 246)"
                class="w-6 h-6 ml-auto"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                ></path>
              </svg>
            </button>

            <div
              className={`${
                isDomainActive ? "" : "hidden"
              } fixed top-16 left-0 h-full py-8 p-4 bg-white w-full md:w-[500px] space-y-8 capitalize text-base`}
              id="menu"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="w-6 h-6"
                id="nav-go-back"
                onClick={handleDomainClick}
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M15.75 19.5L8.25 12l7.5-7.5"
                ></path>
              </svg>
              <div>
                <p class="text-lg font-medium mb-4 ml-5">domains</p>

                <ul class="space-y-2">
                  <li>
                    <MenuItem
                      href="/domains"
                      menuName="Search Your Domain"
                      handleClick={handleClick}
                    >
                      <svg
                        height="20px"
                        viewBox="0 -0.5 25 25"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          fill-rule="evenodd"
                          clip-rule="evenodd"
                          d="M5.5 10.7655C5.50003 8.01511 7.44296 5.64777 10.1405 5.1113C12.8381 4.57483 15.539 6.01866 16.5913 8.55977C17.6437 11.1009 16.7544 14.0315 14.4674 15.5593C12.1804 17.0871 9.13257 16.7866 7.188 14.8415C6.10716 13.7604 5.49998 12.2942 5.5 10.7655Z"
                          stroke="#000000"
                          stroke-width="1.5"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        ></path>
                        <path
                          d="M17.029 16.5295L19.5 19.0005"
                          stroke="#000000"
                          stroke-width="1.5"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        ></path>
                      </svg>
                    </MenuItem>
                  </li>
                  <li>
                    <MenuItem
                      handleClick={handleClick}
                      menuName="Transfer Your Domain"
                      href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=transfer"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        height="20"
                        viewBox="0 0 24 24"
                      >
                        <g
                          fill="none"
                          fillRule="evenodd"
                          stroke="none"
                          strokeWidth="1"
                        >
                          <g>
                            <path fillRule="nonzero" d="M0 0H24V24H0z"></path>
                            <path
                              stroke="#0C0310"
                              strokeLinecap="round"
                              strokeWidth="2"
                              d="M19 7H5m15 10H5"
                            ></path>
                            <path
                              stroke="#0C0310"
                              strokeLinecap="round"
                              strokeWidth="2"
                              d="M16 3l3.293 3.293a1 1 0 010 1.414L16 11M8 13l-3.293 3.293a1 1 0 000 1.414L8 21"
                            ></path>
                          </g>
                        </g>
                      </svg>
                    </MenuItem>
                  </li>
                  <li>
                    <MenuItem
                      handleClick={handleClick}
                      menuName="WHOIS Lookup"
                      href="/whois"
                    >
                      <svg
                        height="20px"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M20.501 6.028V6h-.02A10.28 10.28 0 0 0 4.519 6H4.5v.028a10.262 10.262 0 0 0 0 12.944V19h.02a10.28 10.28 0 0 0 15.962 0h.021v-.028a10.262 10.262 0 0 0 0-12.944zM13 6V3.272A4.533 4.533 0 0 1 15.54 6zm2.935 1a16.827 16.827 0 0 1 .853 5H13V7zM12 3.272V6H9.46A4.533 4.533 0 0 1 12 3.272zM12 7v5H8.212a16.827 16.827 0 0 1 .853-5zm-4.787 5H3.226a9.234 9.234 0 0 1 1.792-5h2.984a17.952 17.952 0 0 0-.79 5zm0 1a17.952 17.952 0 0 0 .789 5H5.018a9.234 9.234 0 0 1-1.792-5zm1 0H12v5H9.065a16.827 16.827 0 0 1-.853-5zM12 19v2.728A4.533 4.533 0 0 1 9.46 19zm1 2.728V19h2.54A4.533 4.533 0 0 1 13 21.728zM13 18v-5h3.788a16.827 16.827 0 0 1-.853 5zm4.787-5h3.987a9.234 9.234 0 0 1-1.792 5h-2.984a17.952 17.952 0 0 0 .79-5zm0-1a17.952 17.952 0 0 0-.789-5h2.984a9.234 9.234 0 0 1 1.792 5zm1.352-6h-2.501a8.524 8.524 0 0 0-1.441-2.398A9.306 9.306 0 0 1 19.139 6zM9.803 3.602A8.524 8.524 0 0 0 8.363 6H5.86a9.306 9.306 0 0 1 3.942-2.398zM5.861 19h2.501a8.524 8.524 0 0 0 1.441 2.398A9.306 9.306 0 0 1 5.861 19zm9.336 2.398A8.524 8.524 0 0 0 16.637 19h2.502a9.306 9.306 0 0 1-3.942 2.398z"></path>
                        <path fill="none" d="M0 0h24v24H0z"></path>
                      </svg>
                    </MenuItem>
                  </li>
                  <li class="text-md menu-bold">
                    <Link href="/hosting" onClick={handleClick}>
                      <button
                        type="button"
                        class="mr-2 inline-flex w-[90%] h-fit items-center rounded-xl px-5 py-2.5 text-center hover:bg-[#f3f3f3] hover:text-blue-400"
                      >
                        <div
                          type="button"
                          class="mr-5 inline-flex items-center rounded-lg bg-[#F5F5F5] p-2.5 text-sm font-medium"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke-width="1.5"
                            stroke="currentColor"
                            class="w-6 h-6"
                          >
                            <path
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                              class="view-all-options"
                            ></path>
                          </svg>

                          {children}
                        </div>
                        <div class="text-left">
                          <p>All Domain Options</p>
                        </div>
                      </button>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </li>
          <li>
            <button
              class="flex items-center w-full capitalize font-medium"
              type="button"
              id="mobile-menu-opener"
              onClick={handleHostingClick}
            >
              hosting
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="rgb(59 130 246)"
                class="w-6 h-6 ml-auto"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                ></path>
              </svg>
            </button>

            <div
              className={`${
                isHostingActive ? "" : "hidden"
              } fixed top-16 left-0 h-full py-8 p-4 bg-white w-full md:w-[500px] space-y-8 text-base`}
              id="menu"
              style={{ overflow: "auto" }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="w-6 h-6"
                id="nav-go-back"
                onClick={handleHostingClick}
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M15.75 19.5L8.25 12l7.5-7.5"
                ></path>
              </svg>
              <div>
                <p class="text-lg font-medium mb-4 capitalize ml-5">
                  web hosting
                </p>

                <ul class="space-y-2">
                  <li>
                    <MenuItem
                      handleClick={handleClick}
                      menuName="Web Hosting"
                      href="/web-hosting"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        height="20"
                        fill="#000"
                        version="1.1"
                        viewBox="0 0 60 60"
                        xmlSpace="preserve"
                      >
                        <path d="M59 16c.6 0 1-.4 1-1V1c0-.6-.4-1-1-1H1C.4 0 0 .4 0 1v14c0 .6.4 1 1 1h3v6H1c-.6 0-1 .4-1 1v14c0 .6.4 1 1 1h3v6H1c-.6 0-1 .4-1 1v14c0 .6.4 1 1 1h58c.6 0 1-.4 1-1V45c0-.6-.4-1-1-1h-3v-6h3c.6 0 1-.4 1-1V23c0-.6-.4-1-1-1h-3v-6h3zM2 2h56v12H2V2zm56 56H2V46h56v12zm-4-14H6v-6h48v6zm4-8H2V24h56v12zm-4-14H6v-6h48v6z"></path>
                        <path d="M5 5H7V11H5z"></path>
                        <path d="M10 5H12V11H10z"></path>
                        <path d="M15 5H17V11H15z"></path>
                        <path d="M20 5H22V11H20z"></path>
                        <path d="M25 5H27V11H25z"></path>
                        <path d="M30 5H32V11H30z"></path>
                        <path d="M37 5H55V7H37z"></path>
                        <path d="M44 9H55V11H44z"></path>
                        <path d="M37 9H42V11H37z"></path>
                        <path d="M41 27H55V29H41z"></path>
                        <path d="M5 27H20V29H5z"></path>
                        <path d="M41 31H55V33H41z"></path>
                        <path d="M5 31H20V33H5z"></path>
                        <path d="M5 49H27V51H5z"></path>
                        <path d="M5 53H27V55H5z"></path>
                        <path d="M23 27H26V29H23z"></path>
                        <path d="M29 27H32V29H29z"></path>
                        <path d="M35 27H38V29H35z"></path>
                        <path d="M23 31H26V33H23z"></path>
                        <path d="M29 31H32V33H29z"></path>
                        <path d="M35 31H38V33H35z"></path>
                        <path d="M30 49H33V51H30z"></path>
                        <path d="M36 49H39V51H36z"></path>
                        <path d="M42 49H45V51H42z"></path>
                        <path d="M30 53H33V55H30z"></path>
                        <path d="M36 53H39V55H36z"></path>
                        <path d="M42 53H45V55H42z"></path>
                        <path d="M48 49H50V55H48z"></path>
                        <path d="M53 49H55V55H53z"></path>
                      </svg>
                    </MenuItem>
                  </li>
                  <li>
                    <MenuItem
                      handleClick={handleClick}
                      menuName="Cloud Hosting"
                      href="/cloud-hosting"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        viewBox="0 -3 20 20"
                      >
                        <g
                          fill="none"
                          fillRule="evenodd"
                          stroke="none"
                          strokeWidth="1"
                        >
                          <g fill="#000" transform="translate(-380 -3442)">
                            <g transform="translate(56 160)">
                              <path d="M340.445 3286.24s-.703-1.816-2.559-3.058c-4.282-2.867-10.156-.242-10.822 4.918-.005.038-.06.04-.029.032a3.993 3.993 0 00-3 4.404c.365 2.837 3.964 4.29 3.964 2.412 0-1.155-.42-.793-1.21-1.381-2.086-1.55.316-4.816 2.447-3.123-1.308-4.308 3.25-7.893 7.076-5.866 1.364.722 2.305 2.036 2.587 3.436 2.836-.102 4.52 3.769 1.584 5.54a.995.995 0 00-.484.849c0 .737.791 1.248 1.435.89.302-.167.586-.363.846-.587 2.997-2.577 1.883-7.336-1.835-8.465m-2.446 8.932v-.057c0 .007-.003.012-.003.018l.003.039m-.003-.04c-.01.542-.45.87-.996.87h-6c-1.558 0-1.09-2 0-2h6c.54 0 .976.589.996 1.13"></path>
                            </g>
                          </g>
                        </g>
                      </svg>
                    </MenuItem>
                  </li>
                  <li>
                    <MenuItem
                      handleClick={handleClick}
                      menuName="WordPress Hosting"
                      href="/wordpress-hosting-in-nepal"
                    >
                      <svg
                        fill="#000000"
                        width=""
                        height="20px"
                        viewBox="0 0 32 32"
                        version="1.1"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <title>wordpress</title>
                        <path d="M16 1.004c0 0 0 0-0 0-8.282 0-14.996 6.714-14.996 14.996s6.714 14.996 14.996 14.996c8.282 0 14.996-6.714 14.996-14.996v0c-0.011-8.277-6.718-14.984-14.995-14.996h-0.001zM2.518 16c0-0.003 0-0.007 0-0.011 0-1.983 0.43-3.865 1.203-5.559l-0.034 0.084 6.428 17.619c-4.533-2.238-7.596-6.827-7.597-12.133v-0zM16 29.476c-0.003 0-0.006 0-0.009 0-1.354 0-2.662-0.2-3.895-0.571l0.096 0.025 4.045-11.754 4.143 11.355c0.035 0.075 0.067 0.136 0.103 0.195l-0.005-0.009c-1.331 0.482-2.866 0.761-4.467 0.761-0.003 0-0.006 0-0.010 0h0zM17.859 9.663c0.809-0.037 1.54-0.131 1.54-0.131 0.285-0.030 0.506-0.27 0.506-0.56 0-0.311-0.252-0.563-0.564-0.563-0.009 0-0.018 0-0.027 0.001l0.001-0s-2.193 0.169-3.599 0.169c-1.33 0-3.561-0.187-3.561-0.187-0.014-0.001-0.030-0.002-0.047-0.002-0.306 0-0.555 0.248-0.555 0.555 0 0.29 0.222 0.528 0.506 0.553l0.002 0s0.675 0.076 1.406 0.112l2.099 5.755-2.962 8.847-4.91-14.583c0.811-0.037 1.542-0.125 1.542-0.125 0.286-0.028 0.508-0.268 0.508-0.559 0-0.31-0.251-0.561-0.561-0.561-0.010 0-0.019 0-0.029 0.001l0.001-0s-2.182 0.172-3.591 0.172c-0.25 0-0.547-0.010-0.862-0.019 2.488-3.641 6.616-6.003 11.296-6.013h0.002c0.006 0 0.014-0 0.021-0 3.508 0 6.701 1.346 9.093 3.549l-0.009-0.009c-0.057-0.004-0.114-0.011-0.176-0.011-1.259 0.038-2.265 1.068-2.265 2.333 0 0.021 0 0.041 0.001 0.062l-0-0.003c0.151 1.212 0.626 2.291 1.334 3.175l-0.010-0.012c0.681 1.054 1.093 2.337 1.112 3.715l0 0.005c-0.154 1.603-0.517 3.076-1.064 4.457l0.038-0.11-1.343 4.48-4.874-14.508zM27.833 9.533c1.037 1.866 1.647 4.092 1.647 6.46 0 4.95-2.665 9.277-6.639 11.625l-0.063 0.034 4.118-11.905c0.625-1.423 0.999-3.079 1.025-4.819l0-0.010c0-0.009 0-0.019 0-0.029 0-0.479-0.032-0.95-0.093-1.412l0.006 0.054z"></path>
                      </svg>
                    </MenuItem>
                  </li>
                  <li>
                    <MenuItem
                      handleClick={handleClick}
                      menuName="eCommerce Hosting"
                      href="/ecommerce-hosting-in-nepal"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        height="20"
                        viewBox="0 0 64 64"
                      >
                        <g data-name="12 site">
                          <path d="M17.5 9.08a2 2 0 11-2-2.03 2.021 2.021 0 012 2.03zM11.5 9.08a2 2 0 11-2-2.03 2.021 2.021 0 012 2.03zM23.5 9.08a2 2 0 11-2-2.03 2.021 2.021 0 012 2.03z"></path>
                          <path d="M58.5 3.5h-53a2.006 2.006 0 00-2 2v53a2.006 2.006 0 002 2h53a2.006 2.006 0 002-2v-53a2.006 2.006 0 00-2-2zm0 55h-53V14.67h53zm0-45.83h-53V5.5h53z"></path>
                          <path d="M56.21 9.91a1 1 0 01-.01 1.41.96.96 0 01-.7.29.976.976 0 01-.71-.3l-.79-.8-.79.8a.976.976 0 01-.71.3.96.96 0 01-.7-.29 1 1 0 01-.01-1.41l.81-.83-.81-.82a1.008 1.008 0 01.01-1.42 1 1 0 011.41.01l.79.81.79-.81a1 1 0 011.41-.01 1.008 1.008 0 01.01 1.42l-.81.82zM49.5 9.08a1 1 0 01-1 1h-4a1 1 0 010-2h4a1 1 0 011 1zM20.15 42.89l3.63-2.09h17.67A2.889 2.889 0 0044 39.24l5.67-10.71a3.089 3.089 0 00-.22-3.22l-.72-1.02a2.906 2.906 0 00-2.34-1.22h-.01l-23.57.06-.15-1.54a3.084 3.084 0 00-3.03-2.81h-5.65a1 1 0 000 2h5.65a1.09 1.09 0 011.04 1.02l1.78 17.46-3.37 1.95a3.158 3.158 0 00-1.34 2.6v.28a3.113 3.113 0 002.83 3.13 4.653 4.653 0 00-.78 2.59 4.408 4.408 0 108.81 0 4.684 4.684 0 00-.77-2.57h9.07a4.6 4.6 0 00-.77 2.57 4.408 4.408 0 108.81 0 4.684 4.684 0 00-.77-2.57h1.81a1 1 0 000-2H20.79a1.107 1.107 0 01-1.05-1.15v-.28a1.211 1.211 0 01.41-.92zm22.09-4.59a.915.915 0 01-.79.5H24.41l-1.03-10.14 23.96-.01zm4.14-13.23h.01a.87.87 0 01.71.38l.73 1.02c.03.05.06.11.09.17l-24.75.02-.15-1.53zm-5.85 22.17a2.581 2.581 0 11-2.4 2.57 2.494 2.494 0 012.4-2.57zm-16.34 0a2.581 2.581 0 11-2.4 2.57 2.494 2.494 0 012.4-2.57z"></path>
                        </g>
                      </svg>
                    </MenuItem>
                  </li>
                  <li class="text-md menu-bold">
                    <Link href="/hosting" onClick={handleClick}>
                      <button
                        type="button"
                        class="mr-2 inline-flex w-[90%] h-fit items-center rounded-xl px-5 py-2.5 text-center hover:bg-[#f3f3f3] hover:text-blue-400"
                      >
                        <div
                          type="button"
                          class="mr-5 inline-flex items-center rounded-lg bg-[#F5F5F5] p-2.5 text-sm font-medium"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            height="20"
                            viewBox="0 0 64 64"
                          >
                            <g data-name="12 site">
                              <path d="M17.5 9.08a2 2 0 11-2-2.03 2.021 2.021 0 012 2.03zM11.5 9.08a2 2 0 11-2-2.03 2.021 2.021 0 012 2.03zM23.5 9.08a2 2 0 11-2-2.03 2.021 2.021 0 012 2.03z"></path>
                              <path d="M58.5 3.5h-53a2.006 2.006 0 00-2 2v53a2.006 2.006 0 002 2h53a2.006 2.006 0 002-2v-53a2.006 2.006 0 00-2-2zm0 55h-53V14.67h53zm0-45.83h-53V5.5h53z"></path>
                              <path d="M56.21 9.91a1 1 0 01-.01 1.41.96.96 0 01-.7.29.976.976 0 01-.71-.3l-.79-.8-.79.8a.976.976 0 01-.71.3.96.96 0 01-.7-.29 1 1 0 01-.01-1.41l.81-.83-.81-.82a1.008 1.008 0 01.01-1.42 1 1 0 011.41.01l.79.81.79-.81a1 1 0 011.41-.01 1.008 1.008 0 01.01 1.42l-.81.82zM49.5 9.08a1 1 0 01-1 1h-4a1 1 0 010-2h4a1 1 0 011 1zM20.15 42.89l3.63-2.09h17.67A2.889 2.889 0 0044 39.24l5.67-10.71a3.089 3.089 0 00-.22-3.22l-.72-1.02a2.906 2.906 0 00-2.34-1.22h-.01l-23.57.06-.15-1.54a3.084 3.084 0 00-3.03-2.81h-5.65a1 1 0 000 2h5.65a1.09 1.09 0 011.04 1.02l1.78 17.46-3.37 1.95a3.158 3.158 0 00-1.34 2.6v.28a3.113 3.113 0 002.83 3.13 4.653 4.653 0 00-.78 2.59 4.408 4.408 0 108.81 0 4.684 4.684 0 00-.77-2.57h9.07a4.6 4.6 0 00-.77 2.57 4.408 4.408 0 108.81 0 4.684 4.684 0 00-.77-2.57h1.81a1 1 0 000-2H20.79a1.107 1.107 0 01-1.05-1.15v-.28a1.211 1.211 0 01.41-.92zm22.09-4.59a.915.915 0 01-.79.5H24.41l-1.03-10.14 23.96-.01zm4.14-13.23h.01a.87.87 0 01.71.38l.73 1.02c.03.05.06.11.09.17l-24.75.02-.15-1.53zm-5.85 22.17a2.581 2.581 0 11-2.4 2.57 2.494 2.494 0 012.4-2.57zm-16.34 0a2.581 2.581 0 11-2.4 2.57 2.494 2.494 0 012.4-2.57z"></path>
                            </g>
                          </svg>

                          {children}
                        </div>
                        <div class="text-left">
                          <p>All Hosting Options</p>
                        </div>
                      </button>
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <p class="text-lg font-medium mb-4 ml-5">Servers</p>

                <ul class="space-y-2">
                  <li>
                    <MenuItem
                      handleClick={handleClick}
                      menuName="Nepal VPS"
                      href="/nepal-based-vps-hosting/"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        xmlnsXlink="http://www.w3.org/1999/xlink"
                        height="20"
                        viewBox="-17.582 -4.664 71.571 87.246"
                      >
                        <use
                          stroke="#003893"
                          strokeWidth="5.165"
                          xlinkHref="#a"
                        ></use>
                        <path
                          id="a"
                          fill="#DC143C"
                          d="M-15 37.57h60L-15 0v80h60l-60-60z"
                        ></path>
                        <g fill="#fff">
                          <path d="M0 35.43c6.6 0 11.95-5.35 11.95-11.95a12.802 12.802 0 01-5.37 6.32l-1.02-.76 2-1.5-2.42-.62 1.28-2.17-2.5.36.37-2.48-2.17 1.3-.62-2.45-1.5 2-1.5-2-.63 2.44-2.16-1.28.37 2.5-2.5-.37 1.3 2.17-2.44.62 2 1.5-1 .77c-2.37-1.4-4.3-3.56-5.38-6.32 0 6.6 5.35 11.95 11.95 11.95zM-5.76 53.03l-5.36-.66 3.25 4.3-4.97 2.12 4.97 2.1-3.25 4.3 5.36-.66-.66 5.37 4.3-3.25L0 71.63l2.1-4.98 4.32 3.26-.66-5.36 5.36.67-3.25-4.3 4.97-2.1-4.97-2.12 3.25-4.3-5.36.65.66-5.36-4.3 3.25L0 45.95l-2.1 4.97-4.32-3.25.66 5.36z"></path>
                        </g>
                      </svg>
                    </MenuItem>
                  </li>
                  <li>
                    <MenuItem
                      handleClick={handleClick}
                      menuName="International VPS"
                      href="/vps-hosting/"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        height="20"
                        viewBox="0 0 48 48"
                      >
                        <path
                          d="M40.5 5.5h-33a2 2 0 00-2 2v33a2 2 0 002 2h33a2 2 0 002-2v-33a2 2 0 00-2-2z"
                          className="g"
                        ></path>
                        <path
                          d="M20.373 11.5h16.502v5H20.373v-5z"
                          className="g"
                        ></path>
                        <path
                          d="M20.373 21.5h16.502v5H20.373v-5z"
                          className="g"
                        ></path>
                        <path
                          d="M20.373 31.5h16.502v5H20.373v-5z"
                          className="g"
                        ></path>
                        <path
                          d="M11.125 11.501H16.125V16.500999999999998H11.125z"
                          className="g"
                        ></path>
                        <path
                          d="M11.125 21.5H16.125V26.5H11.125z"
                          className="g"
                        ></path>
                        <path
                          d="M11.125 31.5H16.125V36.5H11.125z"
                          className="g"
                        ></path>
                      </svg>
                    </MenuItem>
                  </li>
                  <li class="text-md menu-bold">
                    <Link href="/hosting" onClick={handleClick}>
                      <button
                        type="button"
                        class="mr-2 inline-flex w-[90%] h-fit items-center rounded-xl px-5 py-2.5 text-center hover:bg-[#f3f3f3] hover:text-blue-400"
                      >
                        <div
                          type="button"
                          class="mr-5 inline-flex items-center rounded-lg bg-[#F5F5F5] p-2.5 text-sm font-medium"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke-width="1.5"
                            stroke="currentColor"
                            class="w-6 h-6"
                          >
                            <path
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                              class="view-all-options"
                            ></path>
                          </svg>

                          {children}
                        </div>
                        <div class="text-left">
                          <p>All Server Options</p>
                        </div>
                      </button>
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <p class="text-lg font-medium mb-4 ml-5">Resellers</p>

                <ul class="space-y-2">
                  <li>
                    <MenuItem
                      handleClick={handleClick}
                      menuName="Reseller Hosting"
                      href="/reseller-hosting/"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        height="20"
                        fill="#000"
                        version="1.1"
                        viewBox="0 0 400.001 400"
                        xmlSpace="preserve"
                      >
                        <path d="M373.509 51.66H352.76V33.114c0-7.312-5.932-13.246-13.246-13.246H60.485c-7.314 0-13.246 5.935-13.246 13.246v68.875c0 7.316 5.932 13.245 13.246 13.245h279.029c7.314 0 13.246-5.929 13.246-13.245V78.146h20.749v243.711H352.76v-23.842c0-7.316-5.932-13.246-13.246-13.246H60.485c-7.314 0-13.246 5.93-13.246 13.246v23.842H26.491v-108.61H47.24v21.19c0 7.313 5.932 13.244 13.246 13.244h279.029c7.314 0 13.246-5.931 13.246-13.244v-68.872c0-7.315-5.932-13.245-13.246-13.245H60.485c-7.314 0-13.246 5.93-13.246 13.245v21.19H26.491C11.885 186.756 0 198.64 0 213.246v108.609c0 14.606 11.884 26.486 26.491 26.486H47.24v18.546c0 7.313 5.932 13.246 13.246 13.246h279.029c7.314 0 13.246-5.935 13.246-13.246v-18.546h20.749c14.606 0 26.491-11.88 26.491-26.486V78.148C400 63.54 388.115 51.66 373.509 51.66zM109.052 88.304c-11.462 0-20.751-9.293-20.751-20.75 0-11.462 9.29-20.751 20.751-20.751 11.459 0 20.749 9.289 20.749 20.751 0 11.457-9.29 20.75-20.749 20.75zm110.815-7.506c0 5.483-4.448 9.931-9.937 9.931-5.485 0-9.933-4.447-9.933-9.931V54.31c0-5.488 4.446-9.936 9.933-9.936s9.937 4.447 9.937 9.936v26.488zm44.149 0c0 5.483-4.445 9.931-9.933 9.931-5.485 0-9.933-4.447-9.933-9.931V54.31c0-5.488 4.446-9.936 9.933-9.936s9.933 4.447 9.933 9.936v26.488zm44.151 0c0 5.483-4.446 9.931-9.935 9.931-5.486 0-9.934-4.447-9.934-9.931V54.31c0-5.488 4.446-9.936 9.934-9.936 5.486 0 9.935 4.447 9.935 9.936v26.488zM288.3 186.759c0-5.486 4.446-9.936 9.934-9.936 5.486 0 9.935 4.449 9.935 9.936v26.488c0 5.486-4.446 9.937-9.935 9.937-5.486 0-9.934-4.449-9.934-9.937v-26.488zm-44.15 0c0-5.486 4.446-9.936 9.933-9.936s9.933 4.449 9.933 9.936v26.488c0 5.486-4.445 9.937-9.933 9.937-5.485 0-9.933-4.449-9.933-9.937v-26.488zm-44.15 0c0-5.486 4.447-9.936 9.934-9.936 5.485 0 9.936 4.449 9.936 9.936v26.488c0 5.486-4.448 9.937-9.936 9.937-5.486 0-9.934-4.45-9.934-9.937v-26.488zm-90.948-7.509c11.459 0 20.749 9.29 20.749 20.752s-9.29 20.752-20.749 20.752c-11.462 0-20.751-9.29-20.751-20.752s9.289-20.752 20.751-20.752zm0 173.953c-11.462 0-20.751-9.289-20.751-20.751 0-11.457 9.29-20.75 20.751-20.75 11.459 0 20.749 9.293 20.749 20.75 0 11.462-9.29 20.751-20.749 20.751zm110.815-7.507c0 5.487-4.448 9.936-9.937 9.936-5.485 0-9.933-4.446-9.933-9.936v-26.488c0-5.481 4.446-9.93 9.933-9.93s9.937 4.445 9.937 9.93v26.488zm44.149 0c0 5.487-4.445 9.936-9.933 9.936-5.485 0-9.933-4.446-9.933-9.936v-26.488c0-5.481 4.446-9.93 9.933-9.93s9.933 4.445 9.933 9.93v26.488zm44.151 0c0 5.487-4.446 9.936-9.935 9.936-5.486 0-9.934-4.446-9.934-9.936v-26.488c0-5.481 4.446-9.93 9.934-9.93 5.486 0 9.935 4.445 9.935 9.93v26.488z"></path>
                      </svg>
                    </MenuItem>
                  </li>
                  <li class="text-md menu-bold mb-20">
                    <Link href="/hosting" onClick={handleClick}>
                      <button
                        type="button"
                        class="mr-2 inline-flex w-[90%] h-fit items-center rounded-xl px-5 py-2.5 text-center hover:bg-[#f3f3f3] hover:text-blue-400"
                      >
                        <div
                          type="button"
                          class="mr-5 inline-flex items-center rounded-lg bg-[#F5F5F5] p-2.5 text-sm font-medium"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke-width="1.5"
                            stroke="currentColor"
                            class="w-6 h-6"
                          >
                            <path
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                              class="view-all-options"
                            ></path>
                          </svg>

                          {children}
                        </div>
                        <div class="text-left">
                          <p>All Reseller Options</p>
                        </div>
                      </button>
                    </Link>
                  </li>
                  <li class="p-5"></li>
                </ul>
              </div>
            </div>
          </li>
          <li>
            <button
              class="flex items-center w-full capitalize font-medium"
              type="button"
              id="mobile-menu-opener"
              onClick={handleCloudClick}
            >
              Cloud Solutions
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="rgb(59 130 246)"
                class="w-6 h-6 ml-auto"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                ></path>
              </svg>
            </button>

            <div
              className={`${
                isCloudActive ? "" : "hidden"
              } fixed top-16 left-0 h-full py-8 p-4 bg-white w-full md:w-[500px] space-y-8 capitalize text-base`}
              id="menu"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="w-6 h-6"
                id="nav-go-back"
                onClick={handleCloudClick}
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M15.75 19.5L8.25 12l7.5-7.5"
                ></path>
              </svg>
              <div>
                <p class="text-lg font-medium mb-4 ml-5">
                  Email Solution With Productivity
                </p>

                <ul class="space-y-2">
                  <li>
                    <MenuItem
                      handleClick={handleClick}
                      menuName="Google Workspace"
                      href="/g-suite"
                    >
                      <svg
                        height="20px"
                        viewBox="0 0 16 16"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                      >
                        <path
                          fill="#4285F4"
                          d="M14.9 8.161c0-.476-.039-.954-.121-1.422h-6.64v2.695h3.802a3.24 3.24 0 01-1.407 2.127v1.75h2.269c1.332-1.22 2.097-3.02 2.097-5.15z"
                        ></path>
                        <path
                          fill="#34A853"
                          d="M8.14 15c1.898 0 3.499-.62 4.665-1.69l-2.268-1.749c-.631.427-1.446.669-2.395.669-1.836 0-3.393-1.232-3.952-2.888H1.85v1.803A7.044 7.044 0 008.14 15z"
                        ></path>
                        <path
                          fill="#FBBC04"
                          d="M4.187 9.342a4.17 4.17 0 010-2.68V4.859H1.849a6.97 6.97 0 000 6.286l2.338-1.803z"
                        ></path>
                        <path
                          fill="#EA4335"
                          d="M8.14 3.77a3.837 3.837 0 012.7 1.05l2.01-1.999a6.786 6.786 0 00-4.71-1.82 7.042 7.042 0 00-6.29 3.858L4.186 6.66c.556-1.658 2.116-2.89 3.952-2.89z"
                        ></path>
                      </svg>
                    </MenuItem>
                  </li>
                  <li>
                    <MenuItem
                      handleClick={handleClick}
                      href="/ox-app-suite"
                      menuName="OX Mail Suite"
                    >
                      <svg
                        version="1.0"
                        xmlns="http://www.w3.org/2000/svg"
                        width="20px"
                        height="20px"
                        viewBox="0 0 297.000000 170.000000"
                        preserveAspectRatio="xMidYMid meet"
                      >
                        <g
                          transform="translate(0.000000,170.000000) scale(0.100000,-0.100000)"
                          fill="#000000"
                          stroke="none"
                        >
                          <path
                            d="M2582 1267 c-47 -50 -10 -137 58 -137 41 0 80 39 80 80 0 69 -91 107
		  -138 57z m107 -13 c12 -15 21 -35 21 -46 0 -24 -44 -68 -68 -68 -33 0 -72 38
		  -72 71 0 65 80 93 119 43z"
                          ></path>
                          <path
                            d="M2611 1213 c0 -41 2 -44 10 -24 l9 23 21 -23 c18 -21 19 -22 10 -3
		  -7 15 -7 24 1 32 15 15 -7 42 -33 42 -16 0 -19 -7 -18 -47z m39 16 c0 -5 -7
		  -9 -15 -9 -15 0 -20 12 -9 23 8 8 24 -1 24 -14z"
                          ></path>
                          <path
                            d="M408 1246 c-65 -18 -111 -56 -142 -118 -26 -51 -26 -54 -26 -282 0
		  -212 2 -233 21 -273 25 -53 86 -106 138 -121 26 -8 157 -12 412 -12 373 0 374
		  0 425 24 56 26 98 74 120 133 17 48 19 424 3 488 -14 54 -67 118 -123 148 -40
		  21 -50 22 -411 24 -277 2 -382 -1 -417 -11z m714 -401 l3 -245 -322 0 -323 0
		  0 245 0 245 320 0 319 0 3 -245z"
                          ></path>
                          <path
                            d="M1573 1063 l197 -198 -212 -212 -213 -213 170 0 170 0 127 127 128
		  128 128 -128 127 -127 170 0 170 0 -213 213 -212 212 197 198 198 197 -171 0
		  -170 0 -112 -113 -112 -114 -112 114 -112 113 -170 0 -171 0 198 -197z"
                          ></path>
                        </g>
                      </svg>
                    </MenuItem>
                  </li>
                  <li>
                    <MenuItem
                      handleClick={handleClick}
                      menuName="Zoho Workplace"
                      href="/zoho/"
                    >
                      <svg
                        width=""
                        height="20px"
                        viewBox="0 0 1024 1024"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <g id="Icon">
                          <circle
                            id="Background"
                            cx="512"
                            cy="512"
                            r="512"
                            style={{ fill: "#c82336" }}
                          ></circle>
                          <g id="ZOHO_logo__x28_monochrome_edit_by_krisu_x29_">
                            <path
                              id="O_1_"
                              class="st1"
                              d="M810.3 452.6 829 431v147.8l-18.7 18.7V452.6zm-137.7-2.4h135.2l19-21.9-134.2.1m45.2 62.6c-9.3 0-16.4 3.2-21.7 9.6-5.3 6.4-7.9 15.2-7.9 26.6 0 11.2 2.7 19.9 8 26.2 5.3 6.3 12.4 9.5 21.6 9.5 9.2 0 16.3-3.2 21.5-9.5 5.3-6.4 7.9-15.1 7.9-26.2 0-11.4-2.7-20.2-7.9-26.6-5.2-6.4-12.3-9.6-21.5-9.6zm69.1-37.4v145.5H671.1V453.6h135.8zm-15.2 73.6c0-8-1.4-15.5-4.1-22.3-2.7-6.8-6.7-13-12.1-18.4-5.1-5.2-10.8-9.1-17.2-11.8-6.3-2.6-13.2-3.9-20.5-3.9-7.4 0-14.3 1.3-20.7 3.9-6.4 2.6-12.1 6.6-17.2 11.8-5.3 5.4-9.3 11.5-12 18.3-2.7 6.8-4 14.3-4 22.4 0 8 1.3 15.4 4 22.3s6.7 13.1 12 18.5c4.9 5.1 10.6 9 17 11.6 6.4 2.6 13.3 3.9 20.9 3.9 7.3 0 14.1-1.3 20.5-3.9 6.4-2.6 12.1-6.5 17.2-11.6 5.3-5.5 9.4-11.6 12.1-18.5 2.7-6.8 4.1-14.3 4.1-22.3z"
                            ></path>
                            <path
                              id="H"
                              class="st1"
                              d="m675.2 552-9 25.1L648 448.7l10.1-28.9m-133.4 45.3-.2-1.7L645 447l10.7-30.6-133.4 18.5-9.5 31.8 11.9-1.6zm138.6 115.6-131.7 18.5-17.9-126 13.4 6 .7-1.5-.5-2.1-14.1-6.4-.4-2.5 11.8-1.6.4 1.7 119.7-16.3 18.6 130.2zm-26.4-14.4c0-1-.1-2.1-.3-3.3l-13.1-89.3c-.6-4.1-2-7.2-4.3-9.3-1.8-1.6-4.1-2.5-6.7-2.5-.7 0-1.3.1-2 .2-3.5.5-6.1 2.1-7.7 4.7-1.2 1.9-1.8 4.2-1.8 6.9 0 1 .1 2.1.3 3.2l4.9 34.3-38.3 5.6-4.9-34.3c-.6-4-2-7.1-4.2-9.2-1.8-1.7-4.1-2.6-6.6-2.6-.6 0-1.2 0-1.8.1-3.6.5-6.4 2.1-8 4.7-1.2 1.9-1.8 4.2-1.8 6.9 0 1 .1 2.1.3 3.3L554 575c.6 4.1 2 7.2 4.4 9.2 1.8 1.6 4.1 2.4 6.8 2.4.7 0 1.5-.1 2.2-.2 3.3-.5 5.9-2.1 7.4-4.7 1.1-1.9 1.6-4.1 1.6-6.7 0-1-.1-2.1-.3-3.3l-5.4-35.3 38.3-5.6 5.4 35.3c.6 4.1 2 7.2 4.3 9.2 1.8 1.6 4.1 2.4 6.7 2.4.7 0 1.3-.1 2.1-.2 3.4-.5 6.1-2.1 7.7-4.7 1.2-1.6 1.7-3.9 1.7-6.5z"
                            ></path>
                            <path
                              id="O"
                              class="st1"
                              d="m353.6 543-6.2-47 47.2-111.9 11.7 39.4L357.6 534l-4 9zm101.9-65.8c-3.9-1.7-7.7-2.5-11.4-2.5-4.2 0-8.3 1.1-12.2 3.2-7.4 4.1-13.4 11.5-18 22.4-3 7.1-4.5 13.6-4.5 19.6 0 3 .4 5.9 1.1 8.6 2.3 8.1 7.5 13.8 15.9 17.4 3.9 1.6 7.6 2.5 11.3 2.5 4.2 0 8.2-1.1 12.2-3.2 7.4-4 13.3-11.3 17.8-22 3.1-7.3 4.6-14 4.6-20.1 0-2.9-.4-5.7-1.1-8.4-2.3-8.2-7.4-13.9-15.7-17.5zm62.2-39.6-120.1-55 11.8 39.8 117.8 53.2m-.1 3.6-53.3 121.1L355.6 547v-.1l53.3-121 118.2 53.3zm-31.9 30.6v-2.2c0-6.8-1.2-13.5-3.6-20-2.5-6.9-6.2-12.9-10.9-17.8-4.7-5-10.4-8.9-17.1-11.7-6.7-2.8-13.4-4.2-20.2-4.2h-.3c-6.9 0-13.7 1.6-20.4 4.6-7 3.1-13.1 7.3-18.3 12.8-5.2 5.5-9.4 12.1-12.7 19.8-3.2 7.6-5 15.2-5.3 22.8 0 .9-.1 1.7-.1 2.6 0 6.7 1.2 13.3 3.4 19.7 2.4 6.8 6 12.6 10.8 17.6 4.7 4.9 10.6 8.9 17.5 11.8 6.6 2.8 13.3 4.2 20.1 4.2h.2c6.8 0 13.6-1.5 20.3-4.4 7.1-3.2 13.2-7.5 18.5-13 5.2-5.5 9.5-12.1 12.7-19.7 3.3-7.8 5.1-15.4 5.4-22.9z"
                            ></path>
                            <path
                              id="Z"
                              class="st1"
                              d="m349.5 573.2-19-124.8 8.1-42.3 18.8 126-7.9 41.1zm-2.6 5.2-130.7 20.5-21-128.4 132.2-20.2 19.5 128.1zm-30.1-14.1c0-.7-.1-1.4-.2-2.2-.3-1.8-1-3.4-2-4.6-1-1.2-2.4-2.2-4.2-2.8-1.8-.6-3.9-.9-6.4-.9-2.4 0-5.1.3-8.1.8l-34.9 6c.4-2.7 1.7-6.2 4.1-10.5 2.6-4.8 6.5-10.6 11.6-17.4 1.8-2.4 3.1-4.1 4-5.4.7-.8 1.6-2 2.8-3.6 8-10.5 12.9-19 14.8-25.7 1.1-3.8 1.7-7.6 2-11.5.1-1.1.1-2.1.1-3.1 0-2.8-.2-5.5-.7-8.2-.4-2.4-1-4.5-1.8-6.1-.8-1.6-1.8-2.9-3.1-3.6-1.4-.9-3.4-1.2-6-1.2-2.2 0-4.8.3-7.8.8l-40.4 6.9c-4.9.8-8.5 2.3-10.8 4.4-1.8 1.7-2.8 3.9-2.8 6.5 0 .7.1 1.4.2 2.1.6 3.4 2.4 5.9 5.2 7.2 1.7.8 3.8 1.1 6.2 1.1 1.6 0 3.4-.2 5.4-.5l33.8-5.7c.1.6.1 1.2.1 1.8 0 2.1-.4 4.2-1.1 6.2-1 2.8-3.5 6.8-7.5 11.9-1.1 1.4-2.9 3.5-5.2 6.5-9.1 11-15.6 20.4-19.6 28.3-2.8 5.4-4.7 10.7-5.8 15.9-.6 3-.9 6-.9 8.8 0 2 .2 4 .5 5.8.5 2.7 1.1 4.9 2 6.7.9 1.8 2 3.1 3.5 3.9 1.3.7 3.3 1 5.9 1 3.4 0 7.9-.5 13.7-1.5l36.6-6.3c6.5-1.1 11-2.7 13.6-4.8 2.2-1.9 3.3-4.3 3.2-7zM204.3 422.5l-6.7 33.3-2.3 11.3 132.1-20.2 8.7-45.5-131.8 21.1z"
                            ></path>
                          </g>
                        </g>
                      </svg>
                    </MenuItem>
                  </li>
                  <li>
                    <MenuItem
                      handleClick={handleClick}
                      menuName="Microsoft Office 365"
                      href="/microsoft-office-365"
                    >
                      <svg
                        height="20px"
                        viewBox="0 0 16 16"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                      >
                        <path fill="#F35325" d="M1 1h6.5v6.5H1V1z"></path>
                        <path fill="#81BC06" d="M8.5 1H15v6.5H8.5V1z"></path>
                        <path fill="#05A6F0" d="M1 8.5h6.5V15H1V8.5z"></path>
                        <path fill="#FFBA08" d="M8.5 8.5H15V15H8.5V8.5z"></path>
                      </svg>
                    </MenuItem>
                  </li>
                  <li class="text-md menu-bold">
                    <Link href="/hosting" onClick={handleClick}>
                      <button
                        type="button"
                        class="mr-2 inline-flex w-[90%] h-fit items-center rounded-xl px-5 py-2.5 text-center hover:bg-[#f3f3f3] hover:text-blue-400"
                      >
                        <div
                          type="button"
                          class="mr-5 inline-flex items-center rounded-lg bg-[#F5F5F5] p-2.5 text-sm font-medium"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke-width="1.5"
                            stroke="currentColor"
                            class="w-6 h-6"
                          >
                            <path
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                              class="view-all-options"
                            ></path>
                          </svg>

                          {children}
                        </div>
                        <div class="text-left">
                          <p>All Productivity Options</p>
                        </div>
                      </button>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </li>
        </ul>
      </nav>
    </>
  );
}

export default MobileNav;
