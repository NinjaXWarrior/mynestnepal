import Link from "next/link";

function AfterHero() {
  return (
    <>
      <section class="px-4 lg:px-16 pt-5 border mb-10">
        <div class="container mx-auto">
          <div class="flex flex-row space-x-5 mb-5 shortcuts relative my-auto">
            <Link href="#plans">
              <p class="hover:underline">Pricing</p>
            </Link>
            <Link href="#features">
              <p class="hover:underline">Features</p>
            </Link>
            <Link href="#comparison">
              <p class="hover:underline">Comparison</p>
            </Link>
            <Link href="#faqs">
              <p class="hover:underline">FAQs</p>
            </Link>

            <div class="ml-auto button-search absolute right-0">
              <Link
                type="button"
                class="px-3 py-2 text-lg font-bold text-[15px] leading-[22px] bg-[#1D2A3B] hover:bg-gray-900 text-white cursor-pointer mb-1 find-new-domain-button mt-[-10px]"
                href="/domains"
              >
                Find New Domain
              </Link>
            </div>
          </div>

          <div class="onlymobile">
            <button
              id="dropdownDefaultButton"
              data-dropdown-toggle="dropdown"
              class="text-black bg-none font-medium rounded-lg text-sm px-4 py-2.5 text-center inline-flex items-center"
              type="button"
            >
              More...
              <svg
                class="w-4 h-4 ml-2"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 9l-7 7-7-7"
                ></path>
              </svg>
            </button>
            <div
              id="dropdown"
              class="z-10 hidden bg-white divide-y divide-gray-100 rounded-lg shadow w-44 dark:bg-gray-700"
            >
              <ul
                class="py-2 text-sm text-gray-700 dark:text-gray-200"
                aria-labelledby="dropdownDefaultButton"
              >
                <li>
                  <Link
                    href="#plans"
                    class="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                  >
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link
                    href="#features"
                    class="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                  >
                    Features
                  </Link>
                </li>
                <li>
                  <Link
                    href="#comparison"
                    class="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                  >
                    Comparison
                  </Link>
                </li>
                <li>
                  <Link
                    href="#faqs"
                    class="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                  >
                    FAQs
                  </Link>
                </li>
                <li>
                  <Link
                    href="/domains"
                    class="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                  >
                    Find New Domain
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div class="max323screensize hidden">
            <button
              id="dropdownDefaultButton"
              data-dropdown-toggle="dropdown323"
              class="text-black bg-none font-medium rounded-lg text-sm px-4 py-2.5 text-center inline-flex items-center"
              type="button"
            >
              More...
              <svg
                class="w-4 h-4 ml-2"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 9l-7 7-7-7"
                ></path>
              </svg>
            </button>
            <div
              id="dropdown323"
              class="z-10 hidden bg-white divide-y divide-gray-100 rounded-lg shadow w-44 dark:bg-gray-700"
            >
              <ul
                class="py-2 text-sm text-gray-700 dark:text-gray-200"
                aria-labelledby="dropdownDefaultButton"
              >
                <li>
                  <Link
                    href="#plans"
                    class="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                  >
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link
                    href="#features"
                    class="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                  >
                    Features
                  </Link>
                </li>
                <li>
                  <Link
                    href="#comparison"
                    class="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                  >
                    Comparison
                  </Link>
                </li>
                <li>
                  <Link
                    href="#faqs"
                    class="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                  >
                    FAQs
                  </Link>
                </li>
                <li>
                  <Link
                    href="/domains"
                    class="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                  >
                    Find New Domain
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default AfterHero;
