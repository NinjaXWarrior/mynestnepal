import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function Plans() {
  return (
    <>
      <section class="container px-6  mt-10 flex flex-col justify-between items-start">
        <div class="mx-auto flex flex-col gap-4 items-center">
          <p
            class={
              "text-center font-bold text-4xl md:text-6xl flex gap-4 flex-col sm:flex-row sm:items-center " +
              sourceserifprofont
            }
            id="plans"
          >
            Choose the Best Microsoft Office 365 Plan
          </p>
        </div>

        <div class="grid md:grid-cols-4 border divide-x mt-16">
          {/* <!-- Business Basic plan starts here --> */}
          <div class="p-4">
            <h2 class="text-lg font-medium">Microsoft 365 Business Basic</h2>
            <p class="mt-8 mb-12 text-sm pr-10 font-medium">
              Get Started with Microsoft Office 365
            </p>
            <p class="text-5xl font-bold font-['source_serif_pro'] flex items-center gap-3">
              <span class="text-lg">रू.</span>
              499
              <span class="text-xl font-[Poppins] font-normal"> /user/mo</span>
            </p>
            <p class="mt-5 mb-4 font-bold bg-[#FFEEA9] text-sm px-1 w-fit">
              Receive Quotation in Your Mail
            </p>

            <Link href="https://myaccount.nestwebhost.com/store/microsoft-office-365/business-basic">
              {" "}
              <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                Buy Now
              </button>
            </Link>

            {/* <!-- email essential plan features start here --> */}
            <div class="mt-8 space-y-8">
              <div>
                <ul class="space-y-3 mt-4">
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2"></i>
                    <p class="text-sm">
                      <span class="font-semibold">Web and mobile </span>versions
                      of Microsoft 365 apps only
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2"></i>
                    <p class="text-sm">
                      Chat, call, meet up to{" "}
                      <span class="font-semibold">300 attendees</span>
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2"></i>
                    <p class="text-sm">
                      <span class="font-semibold">1 TB </span>of cloud storage
                      per user
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2"></i>
                    <p class="text-sm">Business-class email</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2"></i>
                    <p class="text-sm">Standard security</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2"></i>
                    <p class="text-sm">Anytime phone and web support</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          {/* <!-- Email Plus  plan starts here --> */}
          <div class="p-4">
            <h2 class="text-lg font-medium">Microsoft 365 Business Standard</h2>
            <p class="mt-8 mb-12 text-sm font-medium pr-10">
              Transform Your Business with Email Plus
            </p>
            <p class="text-5xl font-bold font-['source_serif_pro'] flex items-center gap-3">
              <span class="text-lg">रू.</span>
              XXX
              <span class="text-xl font-[Poppins] font-normal"> /mo</span>
            </p>
            <p class="mt-5 mb-4 font-bold bg-[#FFEEA9] text-sm px-1 w-fit">
              Receive Quotation in Your Mail
            </p>

            <Link href="https://myaccount.nestwebhost.com/submitticket.php?step=2&deptid=2">
              <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                Get a Quotation
              </button>
            </Link>

            <div class="mt-8 space-y-8">
              <div>
                <ul class="space-y-3 mt-4">
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2"></i>
                    <p class="text-sm">
                      Desktop versions of Microsoft 365 apps with premium
                      features
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2"></i>
                    <p class="text-sm">Easily host webinars</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2"></i>
                    <p class="text-sm">
                      Attendee registration and reporting tools
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2"></i>
                    <p class="text-sm">Manage customer appointments</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          {/* <!-- Online Business Essentials --> */}
          <div class="p-4 bg-[#dcecf9]">
            <h2 class="text-lg font-medium">Microsoft 365 Business Premium</h2>
            <p class="mt-8 mb-12 text-sm font-medium pr-10">
              Unleash Potential with Online Business Essentials .
            </p>
            <p class="text-5xl font-bold font-['source_serif_pro'] flex items-center gap-3">
              <span class="text-lg">रू.</span>
              XXX
              <span class="text-xl font-[Poppins] font-normal"> /mo</span>
            </p>
            <p class="mt-5 mb-4 font-bold bg-[#FFEEA9] px-1 text-sm w-fit">
              Receive Quotation in Your Mail
            </p>

            <Link href="https://myaccount.nestwebhost.com/submitticket.php?step=2&deptid=2">
              <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                Get a Quotation
              </button>
            </Link>

            <div class="mt-8 space-y-8">
              <div>
                <ul class="space-y-3 mt-4">
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2"></i>
                    <p class="text-sm">Advanced security</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2"></i>
                    <p class="text-sm">Access and data control</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2"></i>
                    <p class="text-sm">Cyberthreat protection</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* <!-- Business Premium --> */}
          <div class="p-4">
            <h2 class="text-lg font-medium">Microsoft 365 Apps for business</h2>
            <p class="mt-8 mb-12 text-sm font-medium pr-10">
              Unleash Potential with Online Business Essentials .
            </p>
            <p class="text-5xl font-bold font-['source_serif_pro'] flex items-center gap-3">
              <span class="text-lg">रू.</span>
              XXX
              <span class="text-xl font-[Poppins] font-normal"> /mo</span>
            </p>
            <p class="mt-5 mb-4 font-bold bg-[#FFEEA9] px-1 text-sm w-fit">
              Receive Quotation in Your Mail
            </p>

            <Link href="https://myaccount.nestwebhost.com/submitticket.php?step=2&deptid=2">
              <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                Get a Quotation
              </button>
            </Link>

            <div class="mt-8 space-y-8">
              <div>
                <ul class="space-y-3 mt-4">
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2"></i>
                    <p class="text-sm">
                      Desktop versions of Microsoft 365 apps with premium
                      features
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2"></i>
                    <p class="text-sm">1 TB of cloud storage per user</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2"></i>
                    <p class="text-sm">Standard security</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2"></i>
                    <p class="text-sm">Anytime phone and web support</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div class="mx-auto flex flex-col gap-4 items-center mt-10 container md:4/4 px-4">
        <p
          class={
            "text-center mb-2 font-bold text-4xl flex gap-4 flex-col sm:flex-row sm:items-center " +
            sourceserifprofont
          }
        >
          Compare Microsoft Office 365 tech specs{" "}
          <span class="underline">
            {" "}
            <Link href="#comparison">here</Link>{" "}
          </span>
        </p>
        <p class="text-center  font-thin text-lg font-['source_serif_pro'] flex gap-1 flex-col sm:flex-row sm:items-center">
          For similar services and features{" "}
          <Link href="/zoho">
            <span class="underline">explore options here</span>
          </Link>
        </p>
      </div>
    </>
  );
}

export default Plans;
