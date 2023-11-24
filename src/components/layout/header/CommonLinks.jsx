"use client";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { useEffect } from "react";
import Link from "next/link";
import { poppinsfont } from "@/components/font/poppins";

function CommonLinks() {
  // setInterval(() => {
  // 	updateSpanVisibility();
  // }, 600);

  function updateSpanVisibility() {
    var currentDay = new Date().getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
    var currentHour = new Date().getHours();

    var firstSpan = document.getElementById("firstSpan");
    var secondSpan = document.getElementById("secondSpan");

    if (
      currentDay >= 0 &&
      currentDay <= 5 &&
      currentHour >= 11 &&
      currentHour < 18
    ) {
      firstSpan.style.display = "inline"; // Display the first span
      secondSpan.style.display = "none"; // Hide the second span
    } else {
      firstSpan.style.display = "none"; // Hide the first span
      secondSpan.style.display = "inline"; // Display the second span
    }
  }

  useEffect(() => {
    updateSpanVisibility();
  }, []);

  return (
    <nav>
      <NavigationMenu className="container">
        <NavigationMenuList>
          <ul class="flex flex gap-4 sm:gap-8 items-center capitalize">
            <li>
              <Link href="https://myaccount.nestwebhost.com/knowledgebase">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  class="w-6 h-6 xl:hidden"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z"
                  ></path>
                </svg>

                <div class={"hidden xl:block font-[300] " + poppinsfont}>
                  help
                </div>
              </Link>
            </li>
            <li class={"hidden xl:block font-[300] " + poppinsfont}>
              <Link href="https://nestnepal.com/blog/">blog</Link>
            </li>

            <DropdownMenu>
              <DropdownMenuTrigger className="outline-none">
                <span className="hidden xl:block">Sign In</span>
                <p class="cursor-pointer" id="menu-opener" data-name="signin">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="1.5"
                    stroke="currentColor"
                    class="w-6 h-6 xl:hidden"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                    ></path>
                  </svg>
                  <span class="hidden xl:flex"></span>
                </p>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>Registered Users</DropdownMenuLabel>
                <p className="ml-2 text-sm">Have An Account? Sign In Now.</p>
                <DropdownMenuItem>Sign In</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuLabel>New Customer</DropdownMenuLabel>
                <p className="ml-2 text-sm">
                  New To Nest Nepal? Create An Account
                  <br /> To Get Started Today.
                </p>
                <DropdownMenuItem>Create An Account</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuLabel>CONTROL PANEL LINKS</DropdownMenuLabel>
                <DropdownMenuItem>Manage Hostings</DropdownMenuItem>
                <DropdownMenuItem>Manage Domains</DropdownMenuItem>
                <DropdownMenuItem>Manage Invoices</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <NavigationMenuItem>
              <NavigationMenuTrigger>
                <span className="hidden xl:block font-[300] text-black">
                  Contact Us
                </span>
                <p class="cursor-pointer" id="menu-opener" data-name="phone">
                  <svg
                    class="w-6 h-[31px] pt-2 xl:hidden"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M21.97 18.33C21.97 18.69 21.89 19.06 21.72 19.42C21.55 19.78 21.33 20.12 21.04 20.44C20.55 20.98 20.01 21.37 19.4 21.62C18.8 21.87 18.15 22 17.45 22C16.43 22 15.34 21.76 14.19 21.27C13.04 20.78 11.89 20.12 10.75 19.29C9.6 18.45 8.51 17.52 7.47 16.49C6.44 15.45 5.51 14.36 4.68 13.22C3.86 12.08 3.2 10.94 2.72 9.81C2.24 8.67 2 7.58 2 6.54C2 5.86 2.12 5.21 2.36 4.61C2.6 4 2.98 3.44 3.51 2.94C4.15 2.31 4.85 2 5.59 2C5.87 2 6.15 2.06 6.4 2.18C6.66 2.3 6.89 2.48 7.07 2.74L9.39 6.01C9.57 6.26 9.7 6.49 9.79 6.71C9.88 6.92 9.93 7.13 9.93 7.32C9.93 7.56 9.86 7.8 9.72 8.03C9.59 8.26 9.4 8.5 9.16 8.74L8.4 9.53C8.29 9.64 8.24 9.77 8.24 9.93C8.24 10.01 8.25 10.08 8.27 10.16C8.3 10.24 8.33 10.3 8.35 10.36C8.53 10.69 8.84 11.12 9.28 11.64C9.73 12.16 10.21 12.69 10.73 13.22C11.27 13.75 11.79 14.24 12.32 14.69C12.84 15.13 13.27 15.43 13.61 15.61C13.66 15.63 13.72 15.66 13.79 15.69C13.87 15.72 13.95 15.73 14.04 15.73C14.21 15.73 14.34 15.67 14.45 15.56L15.21 14.81C15.46 14.56 15.7 14.37 15.93 14.25C16.16 14.11 16.39 14.04 16.64 14.04C16.83 14.04 17.03 14.08 17.25 14.17C17.47 14.26 17.7 14.39 17.95 14.56L21.26 16.91C21.52 17.09 21.7 17.3 21.81 17.55C21.91 17.8 21.97 18.05 21.97 18.33Z"
                      stroke="#292D32"
                      stroke-width="1.5"
                      strokeMiterlimit="10"
                    ></path>
                  </svg>
                </p>
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <div class="grid sm:grid-cols-2 gap-16 container mx-auto">
                  <div>
                    <p class="text-lg font-medium">call us</p>
                    <p class="mt-3 mb-4">Call Our Award Winning Support 24/7</p>

                    <ul class="space-y-2">
                      <li>
                        <Link
                          class="underline text-[#09757a]"
                          href="tel:+9779815111199"
                        >
                          +977-9815111199
                        </Link>
                      </li>
                      <li>
                        <Link
                          class="underline text-[#09757a]"
                          href="tel:+9779815111199"
                        >
                          +977-9820102536
                        </Link>
                      </li>
                      <li>
                        <Link
                          class="underline text-[#09757a]"
                          href="tel:+977015917627"
                        >
                          +977-01-5917627
                        </Link>{" "}
                        &nbsp;(Sunday to Friday 11 AM to 6 PM NPT)
                      </li>
                      <li>
                        <Link
                          class="underline text-[#09757a]"
                          href="tel:+977015917627"
                        >
                          +977-01-5917927
                        </Link>{" "}
                        &nbsp;(Sunday to Friday 11 AM to 6 PM NPT)
                      </li>
                    </ul>
                  </div>
                  <div>
                    <p class="text-3xl font-medium mb-4">chat now</p>
                    <p>
                      Chat with our sales & support team for quick answers on
                      product features, pricing and more.
                    </p>
                    <p class="mt-4">Hours: 24x7 Chat</p>
                  </div>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <li>
              <div class="hidden xl:block">
                <Link href="tel:+9779815111199">
                  <svg
                    class="w-6 h-6 xl:hidden"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M21.97 18.33C21.97 18.69 21.89 19.06 21.72 19.42C21.55 19.78 21.33 20.12 21.04 20.44C20.55 20.98 20.01 21.37 19.4 21.62C18.8 21.87 18.15 22 17.45 22C16.43 22 15.34 21.76 14.19 21.27C13.04 20.78 11.89 20.12 10.75 19.29C9.6 18.45 8.51 17.52 7.47 16.49C6.44 15.45 5.51 14.36 4.68 13.22C3.86 12.08 3.2 10.94 2.72 9.81C2.24 8.67 2 7.58 2 6.54C2 5.86 2.12 5.21 2.36 4.61C2.6 4 2.98 3.44 3.51 2.94C4.15 2.31 4.85 2 5.59 2C5.87 2 6.15 2.06 6.4 2.18C6.66 2.3 6.89 2.48 7.07 2.74L9.39 6.01C9.57 6.26 9.7 6.49 9.79 6.71C9.88 6.92 9.93 7.13 9.93 7.32C9.93 7.56 9.86 7.8 9.72 8.03C9.59 8.26 9.4 8.5 9.16 8.74L8.4 9.53C8.29 9.64 8.24 9.77 8.24 9.93C8.24 10.01 8.25 10.08 8.27 10.16C8.3 10.24 8.33 10.3 8.35 10.36C8.53 10.69 8.84 11.12 9.28 11.64C9.73 12.16 10.21 12.69 10.73 13.22C11.27 13.75 11.79 14.24 12.32 14.69C12.84 15.13 13.27 15.43 13.61 15.61C13.66 15.63 13.72 15.66 13.79 15.69C13.87 15.72 13.95 15.73 14.04 15.73C14.21 15.73 14.34 15.67 14.45 15.56L15.21 14.81C15.46 14.56 15.7 14.37 15.93 14.25C16.16 14.11 16.39 14.04 16.64 14.04C16.83 14.04 17.03 14.08 17.25 14.17C17.47 14.26 17.7 14.39 17.95 14.56L21.26 16.91C21.52 17.09 21.7 17.3 21.81 17.55C21.91 17.8 21.97 18.05 21.97 18.33Z"
                      stroke="#292D32"
                      stroke-width="1.5"
                      strokeMiterlimit="10"
                    ></path>
                  </svg>
                  <div class="hidden xl:flex items-top">
                    <div class="flex flex-col items-center">
                      <span class="flex text-xl font-bold text-[#3366CC]">
                        <svg
                          class="w-6 h-[22px] mr-2 mt-1"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M21.97 18.33C21.97 18.69 21.89 19.06 21.72 19.42C21.55 19.78 21.33 20.12 21.04 20.44C20.55 20.98 20.01 21.37 19.4 21.62C18.8 21.87 18.15 22 17.45 22C16.43 22 15.34 21.76 14.19 21.27C13.04 20.78 11.89 20.12 10.75 19.29C9.6 18.45 8.51 17.52 7.47 16.49C6.44 15.45 5.51 14.36 4.68 13.22C3.86 12.08 3.2 10.94 2.72 9.81C2.24 8.67 2 7.58 2 6.54C2 5.86 2.12 5.21 2.36 4.61C2.6 4 2.98 3.44 3.51 2.94C4.15 2.31 4.85 2 5.59 2C5.87 2 6.15 2.06 6.4 2.18C6.66 2.3 6.89 2.48 7.07 2.74L9.39 6.01C9.57 6.26 9.7 6.49 9.79 6.71C9.88 6.92 9.93 7.13 9.93 7.32C9.93 7.56 9.86 7.8 9.72 8.03C9.59 8.26 9.4 8.5 9.16 8.74L8.4 9.53C8.29 9.64 8.24 9.77 8.24 9.93C8.24 10.01 8.25 10.08 8.27 10.16C8.3 10.24 8.33 10.3 8.35 10.36C8.53 10.69 8.84 11.12 9.28 11.64C9.73 12.16 10.21 12.69 10.73 13.22C11.27 13.75 11.79 14.24 12.32 14.69C12.84 15.13 13.27 15.43 13.61 15.61C13.66 15.63 13.72 15.66 13.79 15.69C13.87 15.72 13.95 15.73 14.04 15.73C14.21 15.73 14.34 15.67 14.45 15.56L15.21 14.81C15.46 14.56 15.7 14.37 15.93 14.25C16.16 14.11 16.39 14.04 16.64 14.04C16.83 14.04 17.03 14.08 17.25 14.17C17.47 14.26 17.7 14.39 17.95 14.56L21.26 16.91C21.52 17.09 21.7 17.3 21.81 17.55C21.91 17.8 21.97 18.05 21.97 18.33Z"
                            stroke="#292D32"
                            stroke-width="1.5"
                            strokeMiterlimit="10"
                          ></path>
                        </svg>

                        <span id="firstSpan" style={{ display: "none" }}>
                          {" "}
                          981-511-1199
                        </span>
                        <span id="secondSpan" style={{ display: "none" }}>
                          {" "}
                          982-010-2536
                        </span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          xmlnsXlink="http://www.w3.org/1999/xlink"
                          height="20"
                          className="ml-2 mt-1"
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
                      </span>
                      <span class="text-xs ml-2 -m-[0.2rem]">
                        (01-5917627 & 01-5917927)
                      </span>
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
