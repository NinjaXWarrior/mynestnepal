import Link from "next/link";

function DesktopNavGoogleWorkspace() {
  return (
    <nav class="hidden lg:block mr-auto">
      <ul class="flex gap-8 items-center capitalize">
        <li>
          <p
            class="cursor-pointer text-gray-500 hover:text-black font-medium"
            id="menu-opener"
          >
            domains
          </p>

          <div
            class="fixed top-0 left-0 w-full bg-white py-16 px-28 border-t shadow-md grid grid-cols-3 gap-16 border-gray-400 capitalize z-10 -translate-y-[101%] transition duration-500 ease-in-out"
            id="menu"
          >
            <div>
              <p class="text-lg font-medium mb-4">domains</p>

              <ul class="space-y-2">
                <li>
                  <Link class="hover:underline" href="/domains">
                    search your domain
                  </Link>
                </li>
                <li>
                  <Link
                    class="hover:underline"
                    href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=transfer"
                  >
                    transfer your domain
                  </Link>
                </li>
                <li>
                  <Link class="hover:underline" href="/whois">
                    WHOIS lookup
                  </Link>
                </li>
              </ul>
            </div>
            <div></div>
            <div>
              <Link href="/domains">
                <img
                  src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/072c4d74-a9ec-452a-3a20-eb96769eec00/public"
                  alt="domain"
                  loading="lazy"
                  width="325px"
                />
              </Link>

              <div class="mt-4">
                <Link href="/domains" class="font-medium underline">
                  Get Started with your own .co{" "}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    class="w-6 h-6 inline"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M16.72 7.72a.75.75 0 011.06 0l3.75 3.75a.75.75 0 010 1.06l-3.75 3.75a.75.75 0 11-1.06-1.06l2.47-2.47H3a.75.75 0 010-1.5h16.19l-2.47-2.47a.75.75 0 010-1.06z"
                      clip-rule="evenodd"
                    ></path>
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </li>
        <li>
          <p
            class="cursor-pointer text-gray-500 hover:text-black font-medium"
            id="menu-opener"
          >
            hosting
          </p>

          <div
            class="fixed top-0 left-0 w-full bg-white py-16 px-28 border-t shadow-md grid grid-cols-4 gap-16 border-gray-400 capitalize z-10 -translate-y-[101%] transition duration-500 ease-in-out"
            id="menu"
          >
            <div>
              <p class="text-lg font-medium mb-4">web hosting</p>

              <ul class="space-y-2">
                <li>
                  <Link class="hover:underline" href="/web-hosting">
                    web hosting
                  </Link>
                </li>
                <li>
                  <Link href="/cloud-hosting" class="hover:underline">
                    Cloud Hosting
                  </Link>
                </li>
                <li>
                  <Link
                    class="hover:underline"
                    href="/wordpress-hosting-in-nepal/"
                  >
                    wordpress hosting
                  </Link>
                </li>
                <li>
                  <Link
                    class="hover:underline"
                    href="/ecommerce-hosting-in-nepal/"
                  >
                    managed ecommerce hosting
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p class="text-lg font-medium mb-4">servers</p>

              <ul class="space-y-2">
                <li>
                  <Link
                    class="hover:underline"
                    href="/nepal-based-vps-hosting/"
                  >
                    nepal based VPS hosting
                  </Link>
                </li>
                <li>
                  <Link class="hover:underline" href="/vps-hosting/">
                    VPS hosting (international datacenter)
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p class="text-lg font-medium mb-4">resellers</p>

              <ul class="space-y-2">
                <li>
                  <Link class="hover:underline" href="/reseller-hosting/">
                    reseller hosting
                  </Link>
                </li>
              </ul>
            </div>
            <div class="space-y-4">
              <Link href="/hosting">
                <img
                  src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/3d8f221a-87c4-4de3-3503-814513b23600/public"
                  alt="sever & hosting"
                  class="ml-auto"
                  loading="lazy"
                  width="325px"
                />
              </Link>

              <div class="mt-4">
                <Link href="/hosting" class="font-medium underline">
                  Get Started with Our Best Hosting Plans
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    class="w-6 h-6 inline"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M16.72 7.72a.75.75 0 011.06 0l3.75 3.75a.75.75 0 010 1.06l-3.75 3.75a.75.75 0 11-1.06-1.06l2.47-2.47H3a.75.75 0 010-1.5h16.19l-2.47-2.47a.75.75 0 010-1.06z"
                      clip-rule="evenodd"
                    ></path>
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </li>
        <li>
          <p
            class="cursor-pointer text-gray-500 hover:text-black font-medium"
            id="menu-opener"
          >
            emails & productivity
          </p>

          <div
            class="fixed top-0 left-0 w-full bg-white py-16 px-28 border-t shadow-md grid grid-cols-3 gap-16 border-gray-400 capitalize z-10 -translate-y-[101%] transition duration-500 ease-in-out"
            id="menu"
          >
            <div>
              <p class="text-lg font-medium mb-4">
                email solution with productivity
              </p>

              <ul class="space-y-2">
                <li>
                  <Link class="hover:underline" href="/g-suite/">
                    google workspace (g-suite)
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p class="text-lg font-medium mb-4">email</p>

              <ul class="space-y-2">
                <li>
                  <Link class="hover:underline" href="/ox-app-suite/">
                    OX mail suite
                  </Link>
                </li>
              </ul>
            </div>

            <p class="text-lg font-medium mb-4">Microsoft</p>

            <ul class="space-y-2">
              <li>
                <Link href="/microsoft-office-365" class="hover:underline">
                  Microsoft Office 365
                </Link>
              </li>
            </ul>
          </div>
          <div class="space-y-4">
            <Link href="/g-suite">
              <img
                src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/50e952e2-15ed-4e66-02fe-d7c8daa52b00/public"
                alt="email"
                class="ml-auto"
                loading="lazy"
                width="325px"
              />
            </Link>

            <div class="mt-4">
              <Link href="/g-suite" class="font-medium underline">
                Increase your Team's Productivity with Google WorkSpace{" "}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  class="w-6 h-6 inline"
                >
                  <path
                    fill-rule="evenodd"
                    d="M16.72 7.72a.75.75 0 011.06 0l3.75 3.75a.75.75 0 010 1.06l-3.75 3.75a.75.75 0 11-1.06-1.06l2.47-2.47H3a.75.75 0 010-1.5h16.19l-2.47-2.47a.75.75 0 010-1.06z"
                    clip-rule="evenodd"
                  ></path>
                </svg>
              </Link>
            </div>
          </div>
        </li>
      </ul>
    </nav>
  );
}

export default DesktopNavGoogleWorkspace;
