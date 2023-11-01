"use client";

import { useState, useEffect } from "react";

function Domains() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);
  return (
    <>
      {isClient && (
        <section class="px-4 lg:px-16 bg-[#ffffff]">
          <div class="container mx-auto md:4/4">
            <table
              class="large table-fixed w-full border-collapse border text-center leading-loose "
              cellpadding="32px"
            >
              <tr>
                <td class="border hover:bg-[#000000] hover:text-white transition-colors duration-300 cursor-pointer">
                  Best Cloud Hosting
                  <br />
                  Starting @ रू. 150/mo
                </td>
                <td class="border hover:bg-[#000000] hover:text-white transition-colors duration-300 cursor-pointer">
                  Google Workspace
                  <br />
                  Starting @ रू. 449/user/mo
                </td>
                <td class="border hover:bg-[#000000] hover:text-white transition-colors duration-300 cursor-pointer">
                  WordPress Hosting In Nepal
                  <br />
                  Starting @ रू. 2,499/yr
                </td>
                <td rowspan="2">
                  <img
                    class="mx-auto mb-4"
                    loading="lazy"
                    src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/83a41e48-90e8-4157-8861-ed1491714300/public"
                    alt=".com domain"
                    width="125px"
                  />
                  <p class="text-lg">Sale! रू.1,350/year</p>
                  Good things happen here.
                </td>
              </tr>

              <tr>
                <td class="border hover:bg-[#000000] hover:text-white transition-colors duration-300 cursor-pointer">
                  SSL Security
                  <br />
                  Standard on all Plans
                </td>
                <td class="border hover:bg-[#000000] hover:text-white transition-colors duration-300 cursor-pointer">
                  Web Hosting in Nepal
                  <br />
                  रू. 1,399/yr
                </td>
                <td class="border hover:bg-[#000000] hover:text-white transition-colors duration-300 cursor-pointer">
                  Best Reseller Hosting
                  <br />
                  Starting @ रू. 1,499/mo
                </td>
              </tr>
            </table>

            <table
              class="table-fixed w-full border-collapse border md:hidden"
              cellpadding="32px"
            >
              <tr>
                <td class="border hover:bg-[#000000] hover:text-white transition-colors duration-300 cursor-pointer">
                  Best Cloud Hosting
                  <br />
                  Starting @ रू. 150/mo
                </td>
              </tr>
              <tr>
                <td class="border hover:bg-[#000000] hover:text-white transition-colors duration-300 cursor-pointer">
                  Google Workspace
                  <br />
                  Starting @ रू. 449/user/mo
                </td>
              </tr>
              <tr>
                <td class="border hover:bg-[#000000] hover:text-white transition-colors duration-300 cursor-pointer">
                  WordPress Hosting In Nepal
                  <br />
                  Starting @ रू. 2,499/yr
                </td>
              </tr>
              <tr>
                <td class="hover:bg-[#000000] hover:text-white">
                  SSL Security
                  <br />
                  Standard on all Plans
                </td>
              </tr>
              <tr>
                <td class="border hover:bg-[#000000] hover:text-white transition-colors duration-300 cursor-pointer">
                  Web Hosting in Nepal
                  <br />
                  रू. 1,399/yr
                </td>
              </tr>
              <tr>
                <td class="border hover:bg-[#000000] hover:text-white transition-colors duration-300 cursor-pointer">
                  Best Reseller Hosting
                  <br />
                  Starting @ रू. 1,499/mo
                </td>
              </tr>
              <tr>
                <td>
                  <img
                    class="mx-auto mb-4"
                    loading="lazy"
                    src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/83a41e48-90e8-4157-8861-ed1491714300/public"
                    alt=".com domain"
                    width="125px"
                  />
                  <p class="text-lg">Sale! रू.1,350/year</p>
                  Good things happen here.
                </td>
              </tr>
            </table>
          </div>
        </section>
      )}
    </>
  );
}

export default Domains;
