import Link from "next/link";
import { sourceserifprofont } from "../font/sourceserifpro";

function SupportAndAssitance() {
  return (
    <section class="flex items-center justify-center bg-[#3166C2] max-w-full mt-20">
      <div class="w-[88%] py-2 container mx-auto">
        <div class="flex w-full flex-row justify-center pt-16">
          <div class="grid flex-col justify-between h-[full] lg:w-[50%]">
            <div class="md:text-[1rem] bold text-white">
              SUPPORT AND GUIDANCE
            </div>
            <div
              class={
                "mt-0 w-[95%] xl:text-[4rem]/[4.5rem] text-[3rem]/[3.5rem] font-semibold my-5 text-white leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              Expert Help for beginners, pros and just about anyone.
            </div>
            <div class="flex flex-row lg:grid mt-7 lg:mt-0 xl:grid-cols-2 h-fit justify-between w-fit lg:w-[80%] text-white">
              <div class="left flex flex-col">
                <Link href="tel:+977-9815-111199" target="_blank">
                  <div class="flex items-center py-2 pr-5 gap-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      fill="currentColor"
                      class="bi bi-telephone"
                      viewBox="0 0 16 16"
                    >
                      <path d="M3.654 1.328a.678.678 0 0 0-1.015-.063L1.605 2.3c-.483.484-.661 1.169-.45 1.77a17.568 17.568 0 0 0 4.168 6.608 17.569 17.569 0 0 0 6.608 4.168c.601.211 1.286.033 1.77-.45l1.034-1.034a.678.678 0 0 0-.063-1.015l-2.307-1.794a.678.678 0 0 0-.58-.122l-2.19.547a1.745 1.745 0 0 1-1.657-.459L5.482 8.062a1.745 1.745 0 0 1-.46-1.657l.548-2.19a.678.678 0 0 0-.122-.58L3.654 1.328zM1.884.511a1.745 1.745 0 0 1 2.612.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.678.678 0 0 0 .178.643l2.457 2.457a.678.678 0 0 0 .644.178l2.189-.547a1.745 1.745 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.634 18.634 0 0 1-7.01-4.42 18.634 18.634 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877L1.885.511z"></path>
                    </svg>

                    <span class="text-xl lg:text-2xl font-bold">
                      981-511-1199
                    </span>
                  </div>
                </Link>
                <Link href="tel:+977-01-5917627" target="_blank">
                  <div class="flex items-center py-2 gap-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      fill="currentColor"
                      class="bi bi-telephone"
                      viewBox="0 0 16 16"
                    >
                      <path d="M3.654 1.328a.678.678 0 0 0-1.015-.063L1.605 2.3c-.483.484-.661 1.169-.45 1.77a17.568 17.568 0 0 0 4.168 6.608 17.569 17.569 0 0 0 6.608 4.168c.601.211 1.286.033 1.77-.45l1.034-1.034a.678.678 0 0 0-.063-1.015l-2.307-1.794a.678.678 0 0 0-.58-.122l-2.19.547a1.745 1.745 0 0 1-1.657-.459L5.482 8.062a1.745 1.745 0 0 1-.46-1.657l.548-2.19a.678.678 0 0 0-.122-.58L3.654 1.328zM1.884.511a1.745 1.745 0 0 1 2.612.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.678.678 0 0 0 .178.643l2.457 2.457a.678.678 0 0 0 .644.178l2.189-.547a1.745 1.745 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.634 18.634 0 0 1-7.01-4.42 18.634 18.634 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877L1.885.511z"></path>
                    </svg>
                    <span class="text-xl lg:text-2xl font-bold">
                      01-591-7627
                    </span>
                  </div>
                </Link>
              </div>
              <div class="right ml-7 lg:ml-0">
                <Link
                  href="https://api.whatsapp.com/send?phone=9779815111199"
                  target="_blank"
                >
                  <div class="flex items-center py-2 gap-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      fill="currentColor"
                      class="bi bi-chat"
                      viewBox="0 0 16 16"
                    >
                      <path d="M2.678 11.894a1 1 0 0 1 .287.801 10.97 10.97 0 0 1-.398 2c1.395-.323 2.247-.697 2.634-.893a1 1 0 0 1 .71-.074A8.06 8.06 0 0 0 8 14c3.996 0 7-2.807 7-6 0-3.192-3.004-6-7-6S1 4.808 1 8c0 1.468.617 2.83 1.678 3.894zm-.493 3.905a21.682 21.682 0 0 1-.713.129c-.2.032-.352-.176-.273-.362a9.68 9.68 0 0 0 .244-.637l.003-.01c.248-.72.45-1.548.524-2.319C.743 11.37 0 9.76 0 8c0-3.866 3.582-7 8-7s8 3.134 8 7-3.582 7-8 7a9.06 9.06 0 0 1-2.347-.306c-.52.263-1.639.742-3.468 1.105z"></path>
                    </svg>
                    <span class="text-xl lg:text-2xl font-bold">Chat</span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
          <div class="flex items-center justify-center h-[150%] w-[50%]">
            <img
              class="hidden md:flex h-[80%]"
              alt="Nest Nepal Support"
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/6596b3ff-6c31-4120-0c16-3bb08c9e5900/public"
            />
          </div>
        </div>
        <div class="flex pb-10 flex-col mt-10 md:flex-row text-white">
          <div class="mb-10">
            <div class="w-[80%]">
              <h3 class="font-bold mb-4 text-xl">24/7 Support</h3>
              <span class="text-lg text-white">
                Every NestNepal account comes with free 24/7 chat and phone
                support.
              </span>
            </div>
          </div>
          <div class="mb-10">
            <div class="w-[80%]">
              <h3 class="font-bold mb-4 text-xl">
                Expert 1:1 Building Guidance
              </h3>
              <span class="text-lg text-white">
                Get free Deployment and Migration Support for the first time you
                deploy.
              </span>
            </div>
          </div>
          <div class="">
            <div class="w-[80%]">
              <h3 class="font-bold mb-4 text-xl">Beyond Limits</h3>
              <span class="text-lg text-white">
                Get Unlimited Domains, SSD storage, Bandwidth, and Deployment
                Support.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SupportAndAssitance;
