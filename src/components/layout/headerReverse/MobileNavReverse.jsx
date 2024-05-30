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
                  Registration & Lookup
                </p>

                <ul class="space-y-2">
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Search Your Domain"
                      menuDesc="Start Your Journey with a Unique and Memorable Web Address"
                      href="/domains"
                      handleClick={handleClick}
                    >
                      <div className="h-[40px] w-[40px]">
                        <Image
                          src="/images/navbar/search.png"
                          width={40}
                          height={40}
                          alt="Web Hosting"
                        />
                      </div>
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="WHOIS lookup"
                      menuDesc="Instantly Access Domain Ownership and Registration Details"
                      href="/whois"
                      handleClick={handleClick}
                    >
                      <div className="h-[40px] w-[40px]">
                        <Image
                          src="/images/navbar/whois.png"
                          width={40}
                          height={40}
                          alt="Web Hosting"
                        />
                      </div>
                    </MenuItem>
                  </li>
                  <p className="text-[14px] text-gray-600 font-medium pt-4 mb-4 px-5">
                    Transfer & Migration
                  </p>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Free Website Migration"
                      menuDesc="Effortlessly Transfer Your Website Without Any Cost Involved"
                      href="/migrate-to-nest-nepal"
                      handleClick={handleClick}
                    >
                      <div className="h-[40px] w-[40px]">
                        <Image
                          src="/images/navbar/migrate.png"
                          width={40}
                          height={40}
                          alt="Web Hosting"
                        />
                      </div>
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Transfer Your Domain"
                      menuDesc="Seamlessly Move to Enjoy Enhanced Features and Support"
                      href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=transfer"
                      handleClick={handleClick}
                    >
                      <div className="h-[40px] w-[40px]">
                        <Image
                          src="/images/navbar/transfer.png"
                          width={40}
                          height={40}
                          alt="Web Hosting"
                        />
                      </div>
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
                      <div className="h-[40px] w-[40px]">
                        <Image
                          src="/images/navbar/web.png"
                          width={40}
                          height={40}
                          alt="Web Hosting"
                        />
                      </div>
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Cloud Hosting"
                      menuDesc="Robust Cloud Hosting for Swift, Secure, Always Available Service"
                      href="/cloud-hosting"
                      handleClick={handleClick}
                    >
                      <div className="h-[40px] w-[40px]">
                        <Image
                          src="/images/navbar/cloud.png"
                          width={40}
                          height={40}
                          alt="Web Hosting"
                        />
                      </div>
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
                      <div className="h-[40px] w-[40px]">
                        <Image
                          src="/images/navbar/word.png"
                          width={40}
                          height={40}
                          alt="Web Hosting"
                        />
                      </div>
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      handleClick={handleClick}
                      menuName="eCommerce Hosting"
                      menuDesc="Specialized eCommerce Hosting for Seamless, Safe Online Transactions"
                      href="/ecommerce-hosting-in-nepal"
                    >
                      <div className="h-[40px] w-[40px]">
                        <Image
                          src="/images/navbar/ecom.png"
                          width={40}
                          height={40}
                          alt="Web Hosting"
                        />
                      </div>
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
                      <div className="h-[40px] w-[40px]">
                        <Image
                          src="/images/navbar/python.png"
                          width={40}
                          height={40}
                          alt="Web Hosting"
                        />
                      </div>
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      handleClick={handleClick}
                      menuName="Node JS Hosting"
                      menuDesc="Robust, Scalable, and Secure for Dynamic Applications"
                      href="/nodejs-hosting-in-nepal/"
                    >
                      <div className="h-[40px] w-[40px]">
                        <Image
                          src="/images/navbar/node.png"
                          width={40}
                          height={40}
                          alt="Web Hosting"
                        />
                      </div>
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      handleClick={handleClick}
                      menuName="Tomcat Hosting"
                      menuDesc="Efficient, Reliable, and Smooth for Java Environments"
                      href="/tomcat-hosting-in-nepal/"
                    >
                      <div className="h-[40px] w-[40px]">
                        <Image
                          src="/images/navbar/tomcat.png"
                          width={40}
                          height={40}
                          alt="Web Hosting"
                        />
                      </div>
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      handleClick={handleClick}
                      menuName="Django Hosting"
                      menuDesc="Tailored, High-Performance Environments for Rapid Development"
                      href="/python-hosting-in-nepal/"
                    >
                      <div className="h-[40px] w-[40px]">
                        <Image
                          src="/images/navbar/django.png"
                          width={40}
                          height={40}
                          alt="Django Hosting"
                        />
                      </div>
                    </MenuItem>
                  </li>
                </ul>
              </div>
              <div>
                <p className="text-[14px] text-gray-600 font-medium mb-4 px-5">
                  International VPS
                </p>

                <ul class="space-y-2">
                  <li className="text-sm menu-bold">
                    <MenuItem
                      handleClick={handleClick}
                      menuName="International VPS Hosting"
                      menuDesc="Global Reach with Dependable Speed and Security"
                      href="/vps-hosting/"
                    >
                      <div className="h-[40px] w-[40px]">
                        <Image
                          src="/images/navbar/int.png"
                          width={40}
                          height={40}
                          alt="Django Hosting"
                        />
                      </div>
                    </MenuItem>
                  </li>
                  <p className="text-[14px] text-gray-600 font-medium pt-4 mb-4 px-5">
                    Nepal Based VPS
                  </p>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      handleClick={handleClick}
                      menuName="Nepal VPS Hosting"
                      menuDesc="Optimal Performance and Reliability for Local Businesses"
                      href="/nepal-based-vps-hosting/"
                    >
                      <div className="h-[40px] w-[40px]">
                        <Image
                          src="/images/navbar/nepal.png"
                          width={40}
                          height={40}
                          alt="Django Hosting"
                        />
                      </div>
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      handleClick={handleClick}
                      menuName="Nepal Windows VPS Hosting"
                      menuDesc="Reliable, Scalable, and Secure Windows VPS Hosting Solutions"
                      href="/window-vps/"
                    >
                      <div className="h-[40px] w-[40px]">
                        <Image
                          src="/images/navbar/win.png"
                          width={40}
                          height={40}
                          alt="Django Hosting"
                        />
                      </div>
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
                      <div className="h-[40px] w-[40px]">
                        <Image
                          src="/images/navbar/reseller.png"
                          width={40}
                          height={40}
                          alt="Django Hosting"
                        />
                      </div>
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      handleClick={handleClick}
                      menuName="Business 365 Hosting"
                      menuDesc="Empower Your Growth and Reach Your Target Audience Effectively"
                      href="/business/"
                    >
                      <div className="h-[40px] w-[40px]">
                        <Image
                          src="/images/navbar/business.png"
                          width={40}
                          height={40}
                          alt="Django Hosting"
                        />
                      </div>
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
                      <div className="h-[40px] w-[40px]">
                        <Image
                          src="/images/navbar/google.png"
                          width={40}
                          height={40}
                          alt="Django Hosting"
                        />
                      </div>
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      handleClick={handleClick}
                      menuName="Microsoft Office 365"
                      menuDesc="Enjoy Microsoft Office 365 Solutions for Seamless Productivity"
                      href="/microsoft-office-365"
                    >
                      <div className="h-[40px] w-[40px]">
                        <Image
                          src="/images/navbar/office.png"
                          width={40}
                          height={40}
                          alt="Django Hosting"
                        />
                      </div>
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Zoho Workplace"
                      menuDesc="Integrated Zoho Workspace Solutions for Productive Teamwork"
                      href="/zoho/"
                      handleClick={handleClick}
                    >
                      <div className="h-[40px] w-[40px]">
                        <Image
                          src="/images/navbar/zoho.png"
                          alt="zoho"
                          width={40}
                          height={40}
                        />
                      </div>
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
                      <div className="h-[40px] w-[40px]">
                        <Image
                          src="/images/navbar/zohom.png"
                          alt="zoho"
                          width={40}
                          height={40}
                        />
                      </div>
                    </MenuItem>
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
                      <div className="h-[40px] w-[40px]">
                        <Image
                          src="/images/navbar/aws.png"
                          alt="zoho"
                          width={40}
                          height={40}
                        />
                      </div>
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Google Cloud Console"
                      menuDesc="Manage and scale your applications effortlessly with our intuitive Google Cloud Console"
                      href="/google-cloud/"
                      handleClick={handleClick}
                    >
                      <div className="h-[40px] w-[40px]">
                        <Image
                          src="/images/navbar/gcloud.png"
                          alt="zoho"
                          width={40}
                          height={40}
                        />
                      </div>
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
