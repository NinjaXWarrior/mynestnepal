import Link from "next/link";
import React from "react";
import { useEffect } from "react";

function Modal() {
  // useEffect(() => {
  // 	const modalOpenerButtons = document.querySelectorAll(
  // 			"[data-partnersip-modal-open]"
  // 		),
  // 		modal = document.getElementById("partnership-modal"),
  // 		modalOverLay = document.getElementById("partnersip-moal-overlay"),
  // 		closeBtn = document.getElementById("close-partnership-modal");

  // 	modalOpenerButtons.forEach((elm) =>
  // 		elm.addEventListener("click", openModal)
  // 	);

  // 	modalOverLay.addEventListener("click", closeModal);
  // 	closeBtn.addEventListener("click", closeModal);

  // 	function openModal() {
  // 		modal.classList.remove("scale-0");
  // 		modalOverLay.classList.remove("hidden");
  // 	}

  // 	function closeModal() {
  // 		modal.classList.add("scale-0");
  // 		modalOverLay.classList.add("hidden");
  // 	}
  // }, []);

  return (
    <>
      <div
        id="partnership-modal"
        class="bg-[#3575d3] text-white fixed top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 p-12 min-w-[80%] z-20 text-center scale-0 transition duration-200 ease-in-out rounded"
      >
        <button
          id="close-partnership-modal"
          class="text-3xl text-black absolute top-5 right-5"
        >
          &times;
        </button>
        <p class="font-black text-3xl md:text-6xl font-['source_serif_pro'] mb-12">
          Become our Partner
        </p>

        <div class="grid md:grid-cols-2 gap-8 text-center">
          <div>
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/b479f801-cd6f-4bba-1222-1a33ff784100/public"
              alt="individual"
              loading="lazy"
              class="rounded-2xl mb-8 mx-auto"
            />
            <Link
              href="https://forms.gle/22GbBjnnYARbFCUKA"
              target="_blank"
              class="bg-[#98d85b] py-4 px-8 font-bold text-lg rounded-3xl"
            >
              I am an individual
            </Link>
          </div>
          <div>
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/5f3bf732-8b98-4f14-26f5-91e58fd66e00/public"
              alt="company"
              loading="lazy"
              class="rounded-2xl mb-8 mx-auto"
            />
            <Link
              href="https://forms.gle/WmfJ2bhdfSHR7LaSA"
              target="_blank"
              class="bg-[#98d85b] py-4 px-8 font-bold text-lg rounded-3xl"
            >
              I am an company
            </Link>
          </div>
        </div>
      </div>
      <div
        id="partnersip-moal-overlay"
        class="hidden fixed top-0 left-0 w-screen h-screen bg-black/75 z-10"
      ></div>
    </>
  );
}

export default Modal;
