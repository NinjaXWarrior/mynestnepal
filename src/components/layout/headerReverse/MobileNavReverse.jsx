import MenuItem from "@/components/reusables/header/MenuItem";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

function MobileNavReverse({ ref, children, isActive, handleClick }) {
  const [isDomainActive, setIsDomainActive] = useState(false);

  const handleDomainClick = (event) => {
    setIsDomainActive((current) => !current);
  };

  const [isHostingActive, setIsHostingActive] = useState(false);

  const handleHostingClick = (event) => {
    setIsHostingActive((current) => !current);
  };

  const [isCloudActive, setIsCloudActive] = useState(false);

  const handleCloudClick = (event) => {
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
              } fixed top-16 left-0 h-full pt-8 px-4 pb-24 bg-white w-full md:w-[500px] space-y-8 capitalize text-base`}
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
                <p className="text-[14px] text-gray-600 font-medium mb-4 px-5">
                  Domain Information
                </p>

                <ul class="space-y-2">
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Search Your Domain"
                      menuDesc="Start Your Journey with a Unique and Memorable Web Address"
                      href="/domains"
                      handleClick={handleClick}
                    >
                      <Image
                        src="/images/navbar/search.png"
                        width={40}
                        height={40}
                        alt="Web Hosting"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Free Website Migration"
                      menuDesc="Effortlessly Transfer Your Website Without Any Cost Involved"
                      href="/migrate-to-nest-nepal"
                      handleClick={handleClick}
                    >
                      <Image
                        src="/images/navbar/migrate.png"
                        width={40}
                        height={40}
                        alt="Web Hosting"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Transfer Your Domain"
                      menuDesc="Seamlessly Move to Enjoy Enhanced Features and Support"
                      href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=transfer"
                      handleClick={handleClick}
                    >
                      <Image
                        src="/images/navbar/transfer.png"
                        width={40}
                        height={40}
                        alt="Web Hosting"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="WHOIS lookup"
                      menuDesc="Instantly Access Domain Ownership and Registration Details"
                      href="/whois"
                      handleClick={handleClick}
                    >
                      <Image
                        src="/images/navbar/whois.png"
                        width={40}
                        height={40}
                        alt="Web Hosting"
                      />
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
                          class="mr-5 inline-flex items-center rounded-lg py-2.5 text-sm font-medium"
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
              } fixed top-16 left-0 h-full pt-8 px-4 pb-24 bg-white w-full md:w-[500px] space-y-8 text-base`}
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
                <p className="text-[14px] text-gray-600 font-medium mb-4 px-5">
                  Hosting Options
                </p>

                <ul class="space-y-2">
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Web Hosting"
                      menuDesc="Powerful Web Hosting: Fast, Secure, Always Supported"
                      href="/web-hosting"
                      handleClick={handleClick}
                    >
                      <Image
                        src="/images/navbar/web.png"
                        width={40}
                        height={40}
                        alt="Web Hosting"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Cloud Hosting"
                      menuDesc="Robust Cloud Hosting for Swift, Secure, Always Available Service"
                      href="/cloud-hosting"
                      handleClick={handleClick}
                    >
                      <Image
                        src="/images/navbar/cloud.png"
                        width={40}
                        height={40}
                        alt="Web Hosting"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      handleClick={handleClick}
                      menuName="WordPress Hosting"
                      menuDesc={
                        "Optimized WordPress Hosting for Fast, Secure, Reliable Service"
                      }
                      href="/wordpress-hosting-in-nepal"
                    >
                      <Image
                        src="/images/navbar/word.png"
                        width={40}
                        height={40}
                        alt="Web Hosting"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      handleClick={handleClick}
                      menuName="eCommerce Hosting"
                      menuDesc="Specialized eCommerce Hosting for Seamless, Safe Online Transactions"
                      href="/ecommerce-hosting-in-nepal"
                    >
                      <Image
                        src="/images/navbar/ecom.png"
                        width={40}
                        height={40}
                        alt="Web Hosting"
                      />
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
                          class="mr-5 inline-flex items-center rounded-lg py-2.5 text-sm font-medium"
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
                          <p>All Hosting Options</p>
                        </div>
                      </button>
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <p className="text-[14px] text-gray-600 font-medium mb-4 px-5">
                  Code Based
                </p>

                <ul class="space-y-2">
                  <li className="text-sm menu-bold">
                    <MenuItem
                      handleClick={handleClick}
                      menuName="Python Hosting"
                      menuDesc="Fast, Scalable, and Secure Solutions for Your Apps"
                      href="/python-hosting-in-nepal/"
                    >
                      <Image
                        src="/images/navbar/python.png"
                        width={40}
                        height={40}
                        alt="Web Hosting"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      handleClick={handleClick}
                      menuName="Node JS Hosting"
                      menuDesc="Robust, Scalable, and Secure for Dynamic Applications"
                      href="/nodejs-hosting-in-nepal/"
                    >
                      <Image
                        src="/images/navbar/node.png"
                        width={40}
                        height={40}
                        alt="Web Hosting"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      handleClick={handleClick}
                      menuName="Tomcat Hosting"
                      menuDesc="Efficient, Reliable, and Smooth for Java Environments"
                      href="/tomcat-hosting-in-nepal/"
                    >
                      <Image
                        src="/images/navbar/tomcat.png"
                        width={40}
                        height={40}
                        alt="Web Hosting"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      handleClick={handleClick}
                      menuName="Django Hosting"
                      menuDesc="Tailored, High-Performance Environments for Rapid Development"
                      href="/python-hosting-in-nepal/"
                    >
                      <Image
                        src="/images/navbar/django.png"
                        width={40}
                        height={40}
                        alt="Django Hosting"
                      />
                    </MenuItem>
                  </li>
                </ul>
              </div>
              <div>
                <p className="text-[14px] text-gray-600 font-medium mb-4 px-5">
                  VPS
                </p>

                <ul class="space-y-2">
                  <li className="text-sm menu-bold">
                    <MenuItem
                      handleClick={handleClick}
                      menuName="Nepal VPS Hosting"
                      menuDesc="Optimal Performance and Reliability for Local Businesses"
                      href="/nepal-based-vps-hosting/"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        xmlnsXlink="http://www.w3.org/1999/xlink"
                        height="30"
                        width="30"
                        viewBox="-17.582 -4.664 71.571 87.246"
                      >
                        <use stroke="#003893" xlinkHref="#a"></use>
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
                  <li className="text-sm menu-bold">
                    <MenuItem
                      handleClick={handleClick}
                      menuName="International VPS Hosting"
                      menuDesc="Global Reach with Dependable Speed and Security"
                      href="/vps-hosting/"
                    >
                      <Image
                        src="/images/navbar/int.png"
                        width={40}
                        height={40}
                        alt="Django Hosting"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      handleClick={handleClick}
                      menuName="Nepal Windows VPS Hosting"
                      menuDesc="Reliable, Scalable, and Secure Windows VPS Hosting Solutions"
                      href="/window-vps/"
                    >
                      <Image
                        src="/images/navbar/win.png"
                        width={40}
                        height={40}
                        alt="Django Hosting"
                      />
                    </MenuItem>
                  </li>
                </ul>
              </div>
              <div>
                <p className="text-[14px] text-gray-600 font-medium mb-4 px-5">
                  Business
                </p>

                <ul class="space-y-2">
                  <li className="text-sm menu-bold">
                    <MenuItem
                      handleClick={handleClick}
                      menuName="Reseller Hosting"
                      menuDesc="White-Labeled Solutions to Grow and Scale Your Business"
                      href="/reseller-hosting/"
                    >
                      <Image
                        src="/images/navbar/reseller.png"
                        width={40}
                        height={40}
                        alt="Django Hosting"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      handleClick={handleClick}
                      menuName="Business 365 Hosting"
                      menuDesc="Empower Your Growth and Reach Your Target Audience Effectively"
                      href="/business/"
                    >
                      <Image
                        src="/images/navbar/business.png"
                        width={40}
                        height={40}
                        alt="Django Hosting"
                      />
                    </MenuItem>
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
              } fixed top-16 left-0 h-full pt-8 px-4 pb-24 bg-white w-full md:w-[500px] space-y-8 capitalize text-base`}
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
                <p className="text-[14px] text-gray-600 font-medium mb-4 px-5">
                  Workspace Solutions
                </p>

                <ul class="space-y-2">
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Google Workspace"
                      menuDesc="Streamlined Google Workspace Solutions for Efficient Collaboration"
                      href="/g-suite"
                      handleClick={handleClick}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        height="30"
                        fill="none"
                        viewBox="0 0 16 16"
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
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Zoho Workplace"
                      menuDesc="Integrated Zoho Workspace Solutions for Productive Teamwork"
                      href="/zoho/"
                      handleClick={handleClick}
                    >
                      <Image
                        src="/images/zoho/work.png"
                        alt="zoho"
                        width={40}
                        height={40}
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      handleClick={handleClick}
                      menuName="Microsoft Office 365"
                      menuDesc="Enjoy Microsoft Office 365 Solutions for Seamless Productivity"
                      href="/microsoft-office-365"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        height="30"
                        fill="none"
                        viewBox="0 0 16 16"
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
                          class="mr-5 inline-flex items-center rounded-lg py-2.5 text-sm font-medium"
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
              <div>
                <p className="text-[14px] text-gray-600 font-medium mb-4 px-5">
                  Cloud Services
                </p>

                <ul class="space-y-2">
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="AWS Services"
                      menuDesc="Harness Powerful Cloud Technology for Any Scale"
                      href="/aws"
                      handleClick={handleClick}
                    >
                      <Image
                        src="/images/navbar/aws.png"
                        alt="zoho"
                        width={40}
                        height={40}
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Google Cloud Console"
                      menuDesc="Manage and scale your applications effortlessly with our intuitive Google Cloud Console"
                      href="/google-cloud/"
                      handleClick={handleClick}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        height="30"
                        fill="none"
                        viewBox="0 0 16 16"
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
                </ul>
              </div>
              <div>
                <p className="text-[14px] text-gray-600 font-medium mb-4 px-5">
                  Email Solutions
                </p>

                <ul class="space-y-2">
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Zoho Mail hosting"
                      menuDesc="Optimize Your Business with Zoho Mail Hosting"
                      href="/zoho-mail"
                      handleClick={handleClick}
                    >
                      <Image
                        src="/images/navbar/zoho.png"
                        alt="zoho"
                        width={40}
                        height={40}
                      />
                    </MenuItem>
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

export default MobileNavReverse;
