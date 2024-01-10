"use client";
import { poppinsfont } from "../font/poppins";
import { sourceserifprofont } from "../font/sourceserifpro";
import EachPlan from "../reusables/home/eachPlan";
import EachPlanBest from "../reusables/home/eachPlanBest";

function Plans() {
  return (
    <>
      <section class="flex flex-col items-center justify-center max-w-[100vw] overflow-hidden" id="plans">
        <h2
          class={
            "mt-16 px-8 text-center text-[#242424] font-bold text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
            sourceserifprofont
          }
        >
          Choose Your <span className="text-[#1818B3]">Cloud Hosting</span> Plan
        </h2>
        <div
          className={
            "mt-3 text-[#424B57] font-[400] text-[18px] max-w-[800px] text-center mb-16 w-full " +
            poppinsfont
          }
        >
          Crash free, steady hosting with 99% Uptime.
        </div>
        <div class="container mx-auto grid gap-8 lg:gap-4 w-full p-0 lg:grid-cols-3 mb-5 justify-center	">
          <EachPlan
            bgColor="bg-white"
            productTitle="Cloud Thikka"
            productMoto="Empower Your Business with our super fast Cloud Hosting."
            price="150"
            buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-thikka&billingcycle=triennially"
            viewMoreLink="/cloud-hosting#plans"
            duration="mo"
          >
            <>
              <ul class="space-y-2 mt-4">
                <li class="flex items-center gap-3">
                  <i class="bi bi-check2 text-green-600 text-xl"></i>
                  <p class="text-[15px]">
                    <span class="font-semibold">1</span> Website
                  </p>
                </li>
                <li class="flex items-center gap-3">
                  <i class="bi bi-check2 text-green-600 text-xl"></i>
                  <p class="text-[15px]">
                    <span class="font-semibold">5 GB</span> nvme-SSD Storage
                  </p>
                </li>
                <li class="flex items-center gap-3">
                  <i class="bi bi-check2 text-green-600 text-xl"></i>
                  <p class="text-[15px]">
                    <span class="font-semibold">10</span> Email Accounts
                  </p>
                </li>
                <li class="flex items-center gap-3">
                  <i class="bi bi-check2 text-green-600 text-xl"></i>
                  <p class="text-[15px]">
                    <span class="font-semibold">Unlimited</span> Bandwidth
                  </p>
                </li>
                <li class="flex items-center gap-3">
                  <i class="bi bi-check2 text-green-600 text-xl"></i>
                  <p class="text-[15px]">
                    <span class="font-semibold">10 MySQL</span> Databases
                  </p>
                </li>
                <li class="flex items-center gap-3">
                  <i class="bi bi-check2 text-green-600 text-xl"></i>
                  <p class="text-[15px]">
                    <span class="font-semibold">No</span> Free Domain
                  </p>
                </li>
                <li class="flex items-center gap-3">
                  <i class="bi bi-check2 text-green-600 text-xl"></i>
                  <p class="text-[15px]">
                    <span class="font-semibold">Free</span> SSL
                  </p>
                </li>
                <li class="flex items-center gap-3">
                  <i class="bi bi-check2 text-green-600 text-xl"></i>
                  <p class="text-[15px]">
                    <span class="font-semibold">Anycast</span> Nameservers
                  </p>
                </li>
                <li class="flex items-center gap-3">
                  <i class="bi bi-check2 text-green-600 text-xl"></i>
                  <p class="text-[15px]">
                    <span class="font-semibold">Daily</span> Backups
                  </p>
                </li>
                <li class="flex items-center gap-3">
                  <i class="bi bi-check2 text-green-600 text-xl"></i>
                  <p class="text-[15px]">
                    <span class="font-semibold">Free</span> Migration
                  </p>
                </li>
                <li class="flex items-center gap-3">
                  <i class="bi bi-check2 text-green-600 text-xl"></i>
                  <p class="text-[15px]">
                    <span class="font-semibold">cPanel +</span> 1 Click
                    Installer
                  </p>
                </li>
                <li class="flex items-center gap-3">
                  <i class="bi bi-check2 text-green-600 text-xl"></i>
                  <p class="text-[15px]">
                    <span class="font-semibold">Managed</span> WordPress
                  </p>
                </li>
                <li class="flex items-center gap-3">
                  <i class="bi bi-check2 text-green-600 text-xl"></i>
                  <p class="text-[15px]">
                    <span class="font-semibold">WordPress</span> Acceleration
                  </p>
                </li>
                <li class="flex items-center gap-3">
                  <i class="bi bi-check2 text-green-600 text-xl"></i>
                  <p class="text-[15px]">
                    <span class="font-semibold">WordPress</span> Staging Tool
                  </p>
                </li>
                <li class="flex items-center gap-3">
                  <i class="bi bi-check2 text-green-600 text-xl"></i>
                  <p class="text-[15px]">
                    <span class="font-semibold">GIT</span> Access
                  </p>
                </li>
                <li class="flex items-center gap-3">
                  <i class="bi bi-check2 text-green-600 text-xl"></i>
                  <p class="text-[15px]">
                    <span class="font-semibold">SSH</span> Access
                  </p>
                </li>
                <li class="flex items-center gap-3">
                  <i class="bi bi-check2 text-green-600 text-xl"></i>
                  <p class="text-[15px]">
                    <span class="font-semibold">Multiple</span> PHP Versions
                  </p>
                </li>
                <li class="flex items-center gap-3">
                  <i class="bi bi-check2 text-green-600 text-xl"></i>
                  <p class="text-[15px]">
                    <span class="font-semibold">24/7</span> Support
                  </p>
                </li>
                <li class="flex items-center gap-3">
                  <i class="bi bi-check2 text-green-600 text-xl"></i>
                  <p class="text-[15px]">
                    <span class="font-semibold">99.99%</span> Uptime Guarantee
                  </p>
                </li>
              </ul>
            </>
          </EachPlan>

          <EachPlanBest
            bgColor="bg-[#1818B3]"
            productTitle="Cloud Babaal"
            productMoto="Unleash Business Potential with the extreme cloud hosting."
            price="390"
            buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-babaal&billingcycle=triennially"
            viewMoreLink="/cloud-hosting#plans"
            duration="mo"
          >
            <ul class="space-y-2 mt-4">
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">Unlimited</span> Website
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">Unlimited</span> nvme-SSD Storage
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">Unlimited</span> Email Accounts
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">Unlimited</span> Bandwidth
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">Unlimited MySQL</span> Databases
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">Free</span> .COM/.NET.ORG{" "}
                  <span class="semibold">Domain</span>
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">Free</span> SSL
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">Anycast</span> Nameservers
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">Website</span> Builder
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">Multiple</span> Data Centers
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">Daily</span> Backups
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">Free</span> Migration
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">cPanel +</span> 1 Click Installer
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">Managed</span> WordPress
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">WordPress</span> Acceleration
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">WordPress</span> Staging Tool
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">GIT</span> Access
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">SSH</span> Access
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">Multiple</span> PHP Versions
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">24/7</span> Support
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">99.99%</span> Uptime Guarantee
                </p>
              </li>
            </ul>
          </EachPlanBest>
          <EachPlan
            bgColor="bg-white"
            productTitle="Cloud Ramro"
            productMoto="Transform Your Business with best cloud hosting."
            price="210"
            buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-ramro&billingcycle=triennially"
            duration="mo"
            viewMoreLink="/cloud-hosting#plans"
          >
            <ul class="space-y-2 mt-4">
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">5</span> Website
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">Unlimited</span> nvme-SSD Storage
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">50</span> Email Accounts
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">Unlimited</span> Bandwidth
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">30 MySQL</span> Databases
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">No</span> Free Domain
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">Free</span> SSL
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">Anycast</span> Nameservers
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">Website</span> Builder
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">Multiple</span> Data Centers
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">Daily</span> Backups
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">Free</span> Migration
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">cPanel +</span> 1 Click Installer
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">Managed</span> WordPress
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">WordPress</span> Acceleration
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">WordPress</span> Staging Tool
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">GIT</span> Access
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">SSH</span> Access
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">Multiple</span> PHP Versions
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">24/7</span> Support
                </p>
              </li>
              <li class="flex items-center gap-3">
                <i class="bi bi-check2 text-green-600 text-xl"></i>
                <p class="text-[15px]">
                  <span class="font-semibold">99.99%</span> Uptime Guarantee
                </p>
              </li>
            </ul>
          </EachPlan>
        </div>
      </section>
    </>
  );
}

export default Plans;
