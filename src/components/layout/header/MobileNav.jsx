import { poppinsfont } from "@/components/font/poppins";
import MenuItem from "@/components/reusables/header/MenuItem";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useState } from "react";

function MobileNav({ ref, children, isActive, handleClick }) {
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
                <p
                  className={cn(
                    "text-[13px] text-[#5870E1] font-medium mb-4 px-3 py-1 rounded-md bg-[#F2F5FF] border border-[#BECAFF] w-fit",
                    poppinsfont
                  )}
                >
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
                      <Image
                        src={"/images/optimized/header/dom.svg"}
                        width={32}
                        height={32}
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
                        src={"/images/optimized/header/whois.svg"}
                        width={32}
                        height={32}
                        alt="Web Hosting"
                      />
                    </MenuItem>
                  </li>
                </ul>
                <p
                  className={cn(
                    "text-[13px] text-[#5870E1] font-medium mb-4 px-3 py-1 rounded-md bg-[#F2F5FF] border border-[#BECAFF] w-fit mt-4",
                    poppinsfont
                  )}
                >
                  Transfer & Migration
                </p>
                <ul class="space-y-2">
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Free Website Migration"
                      menuDesc="Effortlessly Transfer Your Website Without Any Cost Involved"
                      href="/migrate-to-nest-nepal"
                      handleClick={handleClick}
                    >
                      <Image
                        src="/images/optimized/header/migrate.png"
                        width={32}
                        height={32}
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
                        src="/images/optimized/header/transfer.png"
                        width={32}
                        height={32}
                        alt="Web Hosting"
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
              onClick={handleHostingClick}
            >
              Servers & Hosting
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
                <p
                  className={cn(
                    "text-[13px] text-[#5870E1] font-medium mb-4 px-3 py-1 rounded-md bg-[#F2F5FF] border border-[#BECAFF] w-fit",
                    poppinsfont
                  )}
                >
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
                        src={"/images/optimized/header/web.svg"}
                        width={32}
                        height={32}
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
                        src="/images/optimized/header/cloud.png"
                        width={32}
                        height={32}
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
                        src={"/images/optimized/header/wp.svg"}
                        width={32}
                        height={32}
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
                        src={"/images/optimized/header/ecom.svg"}
                        width={32}
                        height={32}
                        alt="Web Hosting"
                      />
                    </MenuItem>
                  </li>
                  {/* <li class="text-md menu-bold">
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
                  </li> */}
                </ul>
              </div>
              <div>
                <p
                  className={cn(
                    "text-[13px] text-[#5870E1] font-medium mb-4 px-3 py-1 rounded-md bg-[#F2F5FF] border border-[#BECAFF] w-fit",
                    poppinsfont
                  )}
                >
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
                        src={"/images/optimized/header/python.svg"}
                        width={32}
                        height={32}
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
                        src={"/images/optimized/header/nodejs.svg"}
                        width={32}
                        height={32}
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
                        src={"/images/optimized/header/tomcat.svg"}
                        width={32}
                        height={32}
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
                        src={"/images/optimized/header/django.svg"}
                        width={24}
                        height={24}
                        alt="Django Hosting"
                      />
                    </MenuItem>
                  </li>
                </ul>
              </div>
              <div>
                <p
                  className={cn(
                    "text-[13px] text-[#5870E1] font-medium mb-4 px-3 py-1 rounded-md bg-[#F2F5FF] border border-[#BECAFF] w-fit",
                    poppinsfont
                  )}
                >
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
                      <Image
                        src="/images/optimized/header/int.png"
                        width={40}
                        height={40}
                        alt="Django Hosting"
                      />
                    </MenuItem>
                  </li>
                </ul>
              </div>
              <div>
                <p
                  className={cn(
                    "text-[13px] text-[#5870E1] font-medium mt-8 mb-4 px-3 py-1 rounded-md bg-[#F2F5FF] border border-[#BECAFF] w-fit",
                    poppinsfont
                  )}
                >
                  Nepal Based VPS
                </p>
                <ul class="space-y-2">
                  <li className="text-sm menu-bold">
                    <MenuItem
                      handleClick={handleClick}
                      menuName="Nepal VPS Hosting"
                      menuDesc="Optimal Performance and Reliability for Local Businesses"
                      href="/nepal-based-vps-hosting/"
                    >
                      <Image
                        src={"/images/optimized/header/nep.svg"}
                        width={32}
                        height={32}
                        alt="Google Workspace"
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
                        src={"/images/optimized/header/nepwin.svg"}
                        width={32}
                        height={32}
                        alt="Google Workspace"
                      />
                    </MenuItem>
                  </li>
                </ul>
              </div>
              <div>
                <p
                  className={cn(
                    "text-[13px] text-[#5870E1] font-medium mt-8 mb-4 px-3 py-1 rounded-md bg-[#F2F5FF] border border-[#BECAFF] w-fit",
                    poppinsfont
                  )}
                >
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
                        src={"/images/optimized/header/ress.svg"}
                        width={32}
                        height={32}
                        alt="Google Workspace"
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
                        src={"/images/optimized/header/bs365.svg"}
                        width={32}
                        height={32}
                        alt="Google Workspace"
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
              Email & Cloud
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
                onClick={handleCloudClick}
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M15.75 19.5L8.25 12l7.5-7.5"
                ></path>
              </svg>
              <div>
                <p
                  className={cn(
                    "text-[13px] text-[#5870E1] font-medium mb-4 px-3 py-1 rounded-md bg-[#F2F5FF] border border-[#BECAFF] w-fit",
                    poppinsfont
                  )}
                >
                  Google
                </p>

                <ul class="space-y-2">
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Google Workspace"
                      menuDesc="Streamlined solutions for efficient collaboration"
                      href="/g-suite"
                      handleClick={handleClick}
                    >
                      <Image
                        src={"/images/optimized/header/google.svg"}
                        width={28}
                        height={28}
                        alt="Google Workspace"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Google Cloud Console"
                      menuDesc="Easily manage and scale your applications"
                      href="/google-cloud"
                      handleClick={handleClick}
                    >
                      <Image
                        src={"/images/optimized/header/googlec.svg"}
                        width={32}
                        height={32}
                        alt="Google Workspace"
                      />
                    </MenuItem>
                  </li>
                </ul>
              </div>
              <div>
                <p
                  className={cn(
                    "text-[13px] text-[#5870E1] font-medium mb-4 px-3 py-1 rounded-md bg-[#F2F5FF] border border-[#BECAFF] w-fit",
                    poppinsfont
                  )}
                >
                  VPN
                </p>
                <ul class="space-y-2">
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Nord VPN"
                      menuDesc="Encrypt and protect your online presence everywhere"
                      href="/nord-vpn-in-nepal"
                      handleClick={handleClick}
                    >
                      <Image
                        src={"/images/optimized/nord-vpn/himal.png"}
                        width={32}
                        height={32}
                        alt="Nord VPN"
                      />
                    </MenuItem>
                  </li>
                </ul>
              </div>
              <div>
                <p
                  className={cn(
                    "text-[13px] text-[#5870E1] font-medium mb-4 px-3 py-1 rounded-md bg-[#F2F5FF] border border-[#BECAFF] w-fit",
                    poppinsfont
                  )}
                >
                  Microsoft
                </p>
                <ul class="space-y-2">
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Microsoft Office 365"
                      menuDesc="Boost productivity with cloud-based tools"
                      href="/microsoft-office-365"
                      handleClick={handleClick}
                    >
                      <Image
                        src={"/images/optimized/header/365.svg"}
                        width={32}
                        height={32}
                        alt="Google Workspace"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Office LTSC 2024"
                      menuDesc="A stable, long-term solution for business efficiency"
                      href="/microsoft-office-ltsc"
                      handleClick={handleClick}
                    >
                      <Image
                        src={"/images/optimized/header/ltsc.svg"}
                        width={32}
                        height={32}
                        alt="Google Workspace"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Microsoft Copilot"
                      menuDesc="AI assistant for faster, smarter work in Microsoft 365."
                      href="/microsoft-copilot-in-nepal"
                      handleClick={handleClick}
                    >
                      <Image
                        src={"/images/optimized/copilot/copilotplan.png"}
                        width={32}
                        height={32}
                        alt="Google Workspace"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Microsoft Power BI"
                      menuDesc="Unlock powerful data insights with Power BI"
                      href="/microsoft-power-bi-in-nepal"
                      handleClick={handleClick}
                    >
                      <Image
                        src={"/images/optimized/power-bi/begin-journey.png"}
                        width={32}
                        height={32}
                        alt="Power BI"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Microsoft Azure"
                      menuDesc="Run smarter, faster, and more scalable workloads on Azure"
                      href="/microsoft-azure"
                      handleClick={handleClick}
                    >
                      <Image
                        src={"/images/optimized/microsoft-azure/azure.png"}
                        width={32}
                        height={32}
                        alt="Power BI"
                      />
                    </MenuItem>
                  </li>
                </ul>
              </div>
              <div>
                <p
                  className={cn(
                    "text-[13px] text-[#5870E1] font-medium mb-4 px-3 py-1 rounded-md bg-[#F2F5FF] border border-[#BECAFF] w-fit",
                    poppinsfont
                  )}
                >
                  Zoho
                </p>

                <ul className="space-y-2">
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Zoho CRM"
                      menuDesc="Streamline sales and customer engagement with automation"
                      href="/zoho-crm"
                      handleClick={handleClick}
                    >
                      <Image
                        src={"/images/optimized/header/zcrm.svg"}
                        width={32}
                        height={32}
                        alt="Google Workspace"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Bigin by Zoho CRM"
                      menuDesc="Automate sales and boost customer engagement with Zoho Bigin"
                      href="/zoho-bigin"
                      handleClick={handleClick}
                    >
                      <Image
                        src={"/images/optimized/header/zbigin.svg"}
                        width={32}
                        height={32}
                        alt="Google Workspace"
                      />
                    </MenuItem>
                  </li>
                  {/* <li className="text-sm menu-bold">
                          <NavItem
                            menuName="Zoho Bigin"
                            menuDesc="Manage and scale your applications effortlessly with our intuitive Google Cloud Console"
                            href="/google-cloud/"
                            handleNavbarContentState={handleNavbarContentState}
                          >
                            <Image
                              src={"/images/header/zbigin.svg"}
                              width={32}
                              height={32}
                              alt="Google Workspace"
                            />
                          </NavItem>
                        </li> */}
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Zoho Mail"
                      menuDesc="Secure and efficient email hosting for businesses"
                      href="/zoho-mail/"
                      handleClick={handleClick}
                    >
                      <Image
                        src={"/images/optimized/header/zmail.svg"}
                        width={32}
                        height={32}
                        alt="Google Workspace"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Zoho Workplace"
                      menuDesc="Integrated tools for seamless team collaboration"
                      href="/zoho/"
                      handleClick={handleClick}
                    >
                      <Image
                        src={"/images/optimized/header/zws.svg"}
                        width={32}
                        height={32}
                        alt="Google Workspace"
                      />
                    </MenuItem>
                  </li>
                </ul>
              </div>
              <div>
                <p
                  className={cn(
                    "text-[13px] text-[#5870E1] font-medium mb-4 px-3 py-1 rounded-md bg-[#F2F5FF] border border-[#BECAFF] w-fit",
                    poppinsfont
                  )}
                >
                  Others
                </p>

                <ul className="space-y-2">
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Amazon Web Services"
                      menuDesc="Harness power from cloud technology for any scale"
                      href="/aws"
                      handleClick={handleClick}
                    >
                      <Image
                        src={"/images/optimized/header/aws.svg"}
                        width={32}
                        height={32}
                        alt="Google Workspace"
                      />
                    </MenuItem>
                  </li>
                  {/* <li className="text-sm menu-bold">
                          <NavItem
                            menuName="Adobe Creative Cloud"
                            menuDesc="Manage and scale your applications effortlessly with our intuitive Google Cloud Console"
                            href="/adobe/"
                            handleNavbarContentState={handleNavbarContentState}
                          >
                            <Image
                              src={"/images/header/acc.svg"}
                              width={32}
                              height={32}
                              alt="Google Workspace"
                            />
                          </NavItem>
                        </li> */}
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Adobe"
                      menuDesc="Bring your creative ideas to life with adobe creative cloud"
                      href="/adobe/"
                      handleClick={handleClick}
                    >
                      <Image
                        src={"/images/optimized/header/acc.svg"}
                        width={32}
                        height={32}
                        alt="Google Workspace"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Zoom"
                      menuDesc="Seamless video conferencing and collaboration"
                      href="/zoom/"
                      handleClick={handleClick}
                    >
                      <Image
                        src={"/images/optimized/header/zoom.svg"}
                        width={32}
                        height={32}
                        alt="Google Workspace"
                      />
                    </MenuItem>
                  </li>
                  <li className="text-sm menu-bold">
                    <MenuItem
                      menuName="Microsoft Defender"
                      menuDesc="Get 360 protection for your business with MS Defender"
                      href="/microsoft-defender-in-nepal"
                      handleClick={handleClick}
                    >
                      <Image
                        src={"/images/optimized/defender/shield.png"}
                        width={32}
                        height={32}
                        alt="Microsoft Defender"
                      />
                    </MenuItem>
                  </li>
                  {/* <li className="text-sm menu-bold">
                          <NavItem
                            menuName="Visual Studio"
                            menuDesc="Manage and scale your applications effortlessly with our intuitive Google Cloud Console"
                            href="/microsoft-visual-studio/"
                            handleNavbarContentState={handleNavbarContentState}
                          >
                            <Image
                              src={"/images/header/vs.svg"}
                              width={32}
                              height={32}
                              alt="Google Workspace"
                            />
                          </NavItem>
                        </li> */}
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
