"use client";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  DropdownMenu,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { useEffect, useState } from "react";
import Link from "next/link";
import { poppinsfont } from "@/components/font/poppins";
import dynamic from "next/dynamic";

const DropdownMenuContent = dynamic(
  () =>
    import("@/components/ui/dropdown-menu").then(
      (mod) => mod.DropdownMenuContent
    ),
  {
    ssr: false,
  }
);

const DropdownMenuItem = dynamic(
  () =>
    import("@/components/ui/dropdown-menu").then((mod) => mod.DropdownMenuItem),
  {
    ssr: false,
  }
);

const DropdownMenuLabel = dynamic(
  () =>
    import("@/components/ui/dropdown-menu").then(
      (mod) => mod.DropdownMenuLabel
    ),
  {
    ssr: false,
  }
);

const DropdownMenuSeparator = dynamic(
  () =>
    import("@/components/ui/dropdown-menu").then(
      (mod) => mod.DropdownMenuSeparator
    ),
  {
    ssr: false,
  }
);

function CommonLinks({
  handleNavbarContentState,
  sideLinksRef,
  updatePreviousOrder,
  setCurrentOrder,
}) {
  function updateSpanVisibility() {
    var currentDay = new Date().getDay();
    var currentHour = new Date().getHours();

    var firstSpan = document.getElementById("firstSpan");
    var secondSpan = document.getElementById("secondSpan");

    const dayTime =
      currentDay >= 0 && currentDay <= 5 && currentHour >= 7 && currentHour < 18
        ? true
        : false;

    if (dayTime) {
      firstSpan.style.display = "inline";
      secondSpan.style.display = "none";
    } else {
      firstSpan.style.display = "none";
      secondSpan.style.display = "inline";
    }
  }

  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => {
    setMenuOpen((prevOpen) => !prevOpen);
  };

  useEffect(() => {
    // updateSpanVisibility();
  }, []);

  return (
    <nav>
      <NavigationMenu className="container">
        <NavigationMenuList>
          <ul className="flex gap-4 sm:gap-8 items-center capitalize  text-[#111827]">
            <NavigationMenuItem>
              <div
                onClick={() => {
                  updatePreviousOrder();
                  handleNavbarContentState("contact");
                  setCurrentOrder(4);
                }}
                ref={sideLinksRef}
                className="cursor-pointer"
              >
                <span
                  className={
                    "hidden xl:block font-[400] text-black " + poppinsfont
                  }
                >
                  Contact Us
                </span>
                <div
                  className="cursor-pointer"
                  id="menu-opener"
                  data-name="phone"
                  role="button"
                  aria-label="Open phone menu"
                  aria-haspopup="true"
                  aria-controls="phone-menu"
                  aria-expanded="false"
                  tabIndex={0}
                >
                  <svg
                    className="w-6 h-[31px] xl:hidden"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path
                      d="M21.97 18.33C21.97 18.69 21.89 19.06 21.72 19.42C21.55 19.78 21.33 20.12 21.04 20.44C20.55 20.98 20.01 21.37 19.4 21.62C18.8 21.87 18.15 22 17.45 22C16.43 22 15.34 21.76 14.19 21.27C13.04 20.78 11.89 20.12 10.75 19.29C9.6 18.45 8.51 17.52 7.47 16.49C6.44 15.45 5.51 14.36 4.68 13.22C3.86 12.08 3.2 10.94 2.72 9.81C2.24 8.67 2 7.58 2 6.54C2 5.86 2.12 5.21 2.36 4.61C2.6 4 2.98 3.44 3.51 2.94C4.15 2.31 4.85 2 5.59 2C5.87 2 6.15 2.06 6.4 2.18C6.66 2.3 6.89 2.48 7.07 2.74L9.39 6.01C9.57 6.26 9.7 6.49 9.79 6.71C9.88 6.92 9.93 7.13 9.93 7.32C9.93 7.56 9.86 7.8 9.72 8.03C9.59 8.26 9.4 8.5 9.16 8.74L8.4 9.53C8.29 9.64 8.24 9.77 8.24 9.93C8.24 10.01 8.25 10.08 8.27 10.16C8.3 10.24 8.33 10.3 8.35 10.36C8.53 10.69 8.84 11.12 9.28 11.64C9.73 12.16 10.21 12.69 10.73 13.22C11.27 13.75 11.79 14.24 12.32 14.69C12.84 15.13 13.27 15.43 13.61 15.61C13.66 15.63 13.72 15.66 13.79 15.69C13.87 15.72 13.95 15.73 14.04 15.73C14.21 15.73 14.34 15.67 14.45 15.56L15.21 14.81C15.46 14.56 15.7 14.37 15.93 14.25C16.16 14.11 16.39 14.04 16.64 14.04C16.83 14.04 17.03 14.08 17.25 14.17C17.47 14.26 17.7 14.39 17.95 14.56L21.26 16.91C21.52 17.09 21.7 17.3 21.81 17.55C21.91 17.8 21.97 18.05 21.97 18.33Z"
                      stroke="#292D32"
                      strokeWidth="1.5"
                      strokeMiterlimit="10"
                    />
                  </svg>
                </div>
              </div>
            </NavigationMenuItem>
            <li>
              <Link
                href="https://myaccount.nestwebhost.com/knowledgebase"
                aria-label="Help center"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-6 h-6 xl:hidden"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0
           1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442
           -.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0
           11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z"
                  />
                </svg>

                <div className={"hidden xl:block font-[400] " + poppinsfont}>
                  help
                </div>
              </Link>
            </li>

            <li className={"hidden xl:block font-[400] " + poppinsfont}>
              <Link href="/blog" prefetch={false}>
                blog
              </Link>
            </li>
            <li>
              <DropdownMenu>
                <DropdownMenuTrigger
                  className="outline-none"
                  onClick={toggleMenu}
                >
                  <span className="hidden xl:block cursor-pointer font-[400] text-[#111827]">Sign In</span>
                  <div
                    className="cursor-pointer"
                    id="menu-opener"
                    data-name="signin"
                    role="button"
                    aria-label="Sign in"
                    aria-haspopup="true"
                    aria-expanded="false"
                    tabIndex={0}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                      className="w-6 h-6 xl:hidden"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15.75 6a3.75 3.75 0 11-7.5 0 
         3.75 3.75 0 017.5 0zM4.501 20.118a7.5 
         7.5 0 0114.998 0A17.933 17.933 0 
         0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                      />
                    </svg>
                  </div>
                </DropdownMenuTrigger>
                {menuOpen && (
                  <DropdownMenuContent className="bg-white">
                    <DropdownMenuLabel>Registered Users</DropdownMenuLabel>
                    <p className="ml-2 text-[12px]">
                      Have An Account? Sign In Now.
                    </p>
                    <Link href="https://myaccount.nestwebhost.com/clientarea.php">
                      <DropdownMenuItem>Sign In</DropdownMenuItem>
                    </Link>
                    <DropdownMenuSeparator />
                    <DropdownMenuLabel>New Customer</DropdownMenuLabel>
                    <p className="ml-2 text-[12px]">
                      New To Nest Nepal? Create An Account
                      <br /> To Get Started Today.
                    </p>
                    <Link href="https://myaccount.nestwebhost.com/register.php">
                      <DropdownMenuItem>Create An Account</DropdownMenuItem>
                    </Link>
                    <DropdownMenuSeparator />
                    <DropdownMenuLabel>CONTROL PANEL LINKS</DropdownMenuLabel>
                    <Link href="https://myaccount.nestwebhost.com/clientarea.php?action=services">
                      <DropdownMenuItem>Manage Hostings</DropdownMenuItem>
                    </Link>
                    <Link href="https://myaccount.nestwebhost.com/clientarea.php?action=domains">
                      <DropdownMenuItem>Manage Domains</DropdownMenuItem>
                    </Link>
                    <Link href="https://myaccount.nestwebhost.com/clientarea.php?action=invoices">
                      <DropdownMenuItem>Manage Invoices</DropdownMenuItem>
                    </Link>
                  </DropdownMenuContent>
                )}
              </DropdownMenu>
            </li>
            <li>
              <div className="hidden xl:block">
                <Link href="tel:+9779815111199">
                  <svg
                    className="w-6 h-6 xl:hidden"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M21.97 18.33C21.97 18.69 21.89 19.06 21.72 19.42C21.55 19.78 21.33 20.12 21.04 20.44C20.55 20.98 20.01 21.37 19.4 21.62C18.8 21.87 18.15 22 17.45 22C16.43 22 15.34 21.76 14.19 21.27C13.04 20.78 11.89 20.12 10.75 19.29C9.6 18.45 8.51 17.52 7.47 16.49C6.44 15.45 5.51 14.36 4.68 13.22C3.86 12.08 3.2 10.94 2.72 9.81C2.24 8.67 2 7.58 2 6.54C2 5.86 2.12 5.21 2.36 4.61C2.6 4 2.98 3.44 3.51 2.94C4.15 2.31 4.85 2 5.59 2C5.87 2 6.15 2.06 6.4 2.18C6.66 2.3 6.89 2.48 7.07 2.74L9.39 6.01C9.57 6.26 9.7 6.49 9.79 6.71C9.88 6.92 9.93 7.13 9.93 7.32C9.93 7.56 9.86 7.8 9.72 8.03C9.59 8.26 9.4 8.5 9.16 8.74L8.4 9.53C8.29 9.64 8.24 9.77 8.24 9.93C8.24 10.01 8.25 10.08 8.27 10.16C8.3 10.24 8.33 10.3 8.35 10.36C8.53 10.69 8.84 11.12 9.28 11.64C9.73 12.16 10.21 12.69 10.73 13.22C11.27 13.75 11.79 14.24 12.32 14.69C12.84 15.13 13.27 15.43 13.61 15.61C13.66 15.63 13.72 15.66 13.79 15.69C13.87 15.72 13.95 15.73 14.04 15.73C14.21 15.73 14.34 15.67 14.45 15.56L15.21 14.81C15.46 14.56 15.7 14.37 15.93 14.25C16.16 14.11 16.39 14.04 16.64 14.04C16.83 14.04 17.03 14.08 17.25 14.17C17.47 14.26 17.7 14.39 17.95 14.56L21.26 16.91C21.52 17.09 21.7 17.3 21.81 17.55C21.91 17.8 21.97 18.05 21.97 18.33Z"
                      stroke="#292D32"
                      strokeWidth="1.5"
                      strokeMiterlimit="10"
                    ></path>
                  </svg>
                  <div className="hidden xl:flex items-top">
                    <div className="flex items-center justify-end gap-0.5">
                      <div className="min-h-[1.75rem] min-w-[1.75rem] mt-1.5">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          x="0px"
                          y="0px"
                          width="1.75rem"
                          height="1.75rem"
                          viewBox="0 0 48 48"
                        >
                          <path
                            fill="#fff"
                            d="M4.868,43.303l2.694-9.835C5.9,30.59,5.026,27.324,5.027,23.979C5.032,13.514,13.548,5,24.014,5c5.079,0.002,9.845,1.979,13.43,5.566c3.584,3.588,5.558,8.356,5.556,13.428c-0.004,10.465-8.522,18.98-18.986,18.98c-0.001,0,0,0,0,0h-0.008c-3.177-0.001-6.3-0.798-9.073-2.311L4.868,43.303z"
                          ></path>
                          <path
                            fill="#fff"
                            d="M4.868,43.803c-0.132,0-0.26-0.052-0.355-0.148c-0.125-0.127-0.174-0.312-0.127-0.483l2.639-9.636c-1.636-2.906-2.499-6.206-2.497-9.556C4.532,13.238,13.273,4.5,24.014,4.5c5.21,0.002,10.105,2.031,13.784,5.713c3.679,3.683,5.704,8.577,5.702,13.781c-0.004,10.741-8.746,19.48-19.486,19.48c-3.189-0.001-6.344-0.788-9.144-2.277l-9.875,2.589C4.953,43.798,4.911,43.803,4.868,43.803z"
                          ></path>
                          <path
                            fill="#cfd8dc"
                            d="M24.014,5c5.079,0.002,9.845,1.979,13.43,5.566c3.584,3.588,5.558,8.356,5.556,13.428c-0.004,10.465-8.522,18.98-18.986,18.98h-0.008c-3.177-0.001-6.3-0.798-9.073-2.311L4.868,43.303l2.694-9.835C5.9,30.59,5.026,27.324,5.027,23.979C5.032,13.514,13.548,5,24.014,5 M24.014,42.974C24.014,42.974,24.014,42.974,24.014,42.974C24.014,42.974,24.014,42.974,24.014,42.974 M24.014,42.974C24.014,42.974,24.014,42.974,24.014,42.974C24.014,42.974,24.014,42.974,24.014,42.974 M24.014,4C24.014,4,24.014,4,24.014,4C12.998,4,4.032,12.962,4.027,23.979c-0.001,3.367,0.849,6.685,2.461,9.622l-2.585,9.439c-0.094,0.345,0.002,0.713,0.254,0.967c0.19,0.192,0.447,0.297,0.711,0.297c0.085,0,0.17-0.011,0.254-0.033l9.687-2.54c2.828,1.468,5.998,2.243,9.197,2.244c11.024,0,19.99-8.963,19.995-19.98c0.002-5.339-2.075-10.359-5.848-14.135C34.378,6.083,29.357,4.002,24.014,4L24.014,4z"
                          ></path>
                          <path
                            fill="#40c351"
                            d="M35.176,12.832c-2.98-2.982-6.941-4.625-11.157-4.626c-8.704,0-15.783,7.076-15.787,15.774c-0.001,2.981,0.833,5.883,2.413,8.396l0.376,0.597l-1.595,5.821l5.973-1.566l0.577,0.342c2.422,1.438,5.2,2.198,8.032,2.199h0.006c8.698,0,15.777-7.077,15.78-15.776C39.795,19.778,38.156,15.814,35.176,12.832z"
                          ></path>
                          <path
                            fill="#fff"
                            fillRule="evenodd"
                            d="M19.268,16.045c-0.355-0.79-0.729-0.806-1.068-0.82c-0.277-0.012-0.593-0.011-0.909-0.011c-0.316,0-0.83,0.119-1.265,0.594c-0.435,0.475-1.661,1.622-1.661,3.956c0,2.334,1.7,4.59,1.937,4.906c0.237,0.316,3.282,5.259,8.104,7.161c4.007,1.58,4.823,1.266,5.693,1.187c0.87-0.079,2.807-1.147,3.202-2.255c0.395-1.108,0.395-2.057,0.277-2.255c-0.119-0.198-0.435-0.316-0.909-0.554s-2.807-1.385-3.242-1.543c-0.435-0.158-0.751-0.237-1.068,0.238c-0.316,0.474-1.225,1.543-1.502,1.859c-0.277,0.317-0.554,0.357-1.028,0.119c-0.474-0.238-2.002-0.738-3.815-2.354c-1.41-1.257-2.362-2.81-2.639-3.285c-0.277-0.474-0.03-0.731,0.208-0.968c0.213-0.213,0.474-0.554,0.712-0.831c0.237-0.277,0.316-0.475,0.474-0.791c0.158-0.317,0.079-0.594-0.04-0.831C20.612,19.329,19.69,16.983,19.268,16.045z"
                            clipRule="evenodd"
                          ></path>
                        </svg>
                      </div>
                      <div className="flex flex-col items-end justify-center">
                        <span className="flex text-xl font-bold text-[#2347EF] items-center justify-center">
                          <span>+977-9815-1111-99</span>
                        </span>
                        <span className="text-xs ml-2 -m-[0.2rem]">
                          (Sun-Fri, 8:00 AM - 5:00 PM)
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            </li>
          </ul>
        </NavigationMenuList>
      </NavigationMenu>
    </nav>
  );
}

export default CommonLinks;
