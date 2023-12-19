import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

function CreateAWebsite() {
  return (
    <section class="lg:px-16 pt-16 pb-0 flex flex-col grow-0 justify-center items-center">
      <div class="container mx-auto md:4/4">
        <div class="mx-auto flex flex-col gap-4 items-center pb-12">
          <p class="text-center font-bold text-4xl font-['source_serif_pro'] flex gap-4 flex-col sm:flex-row sm:items-center">
            Cloud-Based Accessibility
          </p>
          <p class="md:text-center text-xl text-[#2A2A2A] font-[500]">
            Office 365 is cloud-based, meaning you can access your files and
            applications from anywhere, using any device with an internet
            connection. This flexibility enables you to work on your documents
            on the go, collaborate with teammates remotely, and access your
            files from multiple devices seamlessly.
          </p>
        </div>

        <div class="flex w-full justify-center">
          <Image
            src="/images/microsoft/cb3.jpg"
            width={1400}
            height={1400}
            alt="microsoft 365"
          />
        </div>
        <div class=" py-14 grid md:grid-cols-2 gap-x-16 gap-y-10">
          <div class="flex flex-col flex-wrap">
            <div>
              <Image
                src="/images/microsoft/cb1.jpg"
                width={800}
                height={800}
                alt=""
              />
            </div>
            <div>
              <p class="mt-4 uppercase tracking-wider text-[14px]">
                Regular Updates
              </p>
            </div>
            <div class="">
              <p class="mt-3 text-6xl font-bold font-['source_serif_pro'] text-[#1D2A3B] max-w-[500px]">
                Regular Updates and New Features{" "}
              </p>
            </div>
            <div>
              <p class="my-5 leading-relaxed max-w-[500px]">
                By choosing Office 365, you benefit from continuous updates and
                feature enhancements. Microsoft regularly releases updates to
                improve performance, security, and introduce new
                functionalities. You don't have to worry about manually
                upgrading to new versions, as updates are applied automatically.
              </p>
            </div>
            <div>
              <Link href="/microsoft-office-365">
                <button class="w-fit flex text-center py-3 px-8 bg-[#1D4191] text-white rounded-sm font-medium capitalize transition ease-in duration-200 hover:scale-105">
                  Get Office
                  <ArrowRight className="ms-3" />
                </button>
              </Link>
            </div>
          </div>

          <div class="flex flex-col flex-wrap">
            <div>
              <Image
                src="/images/microsoft/cb2.jpg"
                width={800}
                height={800}
                alt=""
              />
            </div>
            <div>
              <p class="mt-4 uppercase tracking-wider text-[14px]">Real Time</p>
            </div>
            <div>
              <p class="mt-3 text-6xl font-bold font-['source_serif_pro'] text-[#1D2A3B] max-w-[500px]">
                Real-Time Collaboration
              </p>
            </div>
            <div>
              <p class="my-5 leading-relaxed max-w-[500px]">
                Office 365 offers robust collaboration features, enabling
                multiple users to work on the same document simultaneously. This
                real-time co-authoring capability enhances teamwork and
                productivity, as changes are visible instantly to all
                collaborators.
              </p>
            </div>
            <div>
              <Link href="/zoho">
                <button class="w-fit flex text-center py-3 px-8 bg-[#1D4191] text-white rounded-sm font-medium capitalize transition ease-in duration-200 hover:scale-105">
                  Get Zoho
                  <ArrowRight className="ms-3" />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CreateAWebsite;
