import React from "react";
import Image from "next/image";
import { GeminiIcon } from "@/icons/Google";

const cardData = [
  {
    id: 1,
    title: "Get everyday AI help",
    badge: "Gemini",
    badgeColor: "text-blue-600",
    mediaType: "image",
    mediaUrl: "/revamp/google/ai1.webp",
    icon: (
      <GeminiIcon className={"size-4"}/>
    ),
  },
  {
    id: 2,
    title: "Conquer your inbox",
    badge: "Gmail",
    badgeColor: "text-red-500",
    mediaType: "image",
    mediaUrl: "/revamp/google/ai2.webp",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15" fill="none">
        <path d="M10.9922 3.3125H13.8532V11.5943C13.8532 12.0933 13.4487 12.4978 12.9497 12.4978H11.4439C11.3241 12.4978 11.2092 12.4502 11.1245 12.3655C11.0398 12.2808 10.9922 12.1659 10.9922 12.0461V3.3125Z" fill="url(#paint0_linear_58966_103509)" />
        <path d="M3.46451 3.3125H0.603516V11.5943C0.603516 12.0933 1.00805 12.4978 1.50699 12.4978H3.01277C3.13258 12.4978 3.24748 12.4502 3.3322 12.3655C3.41692 12.2808 3.46451 12.1659 3.46451 12.0461V3.3125Z" fill="#FC413D" />
        <path d="M2.95452 2.29254C2.34972 1.78419 1.44737 1.86234 0.939019 2.46714C0.430666 3.07186 0.508816 3.9742 1.11362 4.48263L6.84148 9.29731C6.95001 9.38854 7.08725 9.43856 7.22903 9.43856C7.37081 9.43856 7.50805 9.38854 7.61658 9.29731L13.3444 4.48256C13.9492 3.9742 14.0273 3.07186 13.519 2.46706C13.0106 1.86234 12.1083 1.78419 11.5035 2.29254L7.22899 5.88565L2.95452 2.29254Z" fill="url(#paint1_linear_58966_103509)" />
        <defs>
          <linearGradient id="paint0_linear_58966_103509" x1="12.4227" y1="3.3125" x2="12.4227" y2="12.4978" gradientUnits="userSpaceOnUse">
            <stop stop-color="#60D673" />
            <stop offset="0.17" stop-color="#42C868" />
            <stop offset="0.39" stop-color="#0EBC5F" />
            <stop offset="0.62" stop-color="#00A9BB" />
            <stop offset="0.86" stop-color="#3C90FF" />
            <stop offset="1" stop-color="#3186FF" />
          </linearGradient>
          <linearGradient id="paint1_linear_58966_103509" x1="0.60353" y1="3.47263" x2="13.8545" y2="3.47263" gradientUnits="userSpaceOnUse">
            <stop offset="0.08" stop-color="#FF63A0" />
            <stop offset="0.3" stop-color="#FC413D" />
            <stop offset="0.5" stop-color="#FC413D" />
            <stop offset="0.65" stop-color="#FC413D" />
            <stop offset="0.72" stop-color="#FC5C30" />
            <stop offset="0.86" stop-color="#FEB10C" />
            <stop offset="0.91" stop-color="#FEC700" />
            <stop offset="0.96" stop-color="#FFDB0F" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    id: 3,
    title: "Surface insights faster",
    badge: "Looker Studio",
    badgeColor: "text-purple-600",
    mediaType: "image",
    mediaUrl: "/revamp/google/ai3.webp",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15" fill="none">
        <g clip-path="url(#clip0_58966_103528)">
          <path d="M7.22703 2.41016C3.56796 2.41016 0.601562 5.3487 0.601562 8.97464V12.0472H1.82276V11.8048C1.82276 10.3344 3.02588 9.14253 4.50983 9.14253C5.99379 9.14253 7.19691 10.3344 7.19691 11.8048V12.0472H8.4181V11.8048C8.4181 9.66654 6.66838 7.93263 4.50983 7.93263C3.6696 7.93263 2.89111 8.19539 2.25341 8.64261C2.92047 7.32881 4.29375 6.4276 5.8801 6.4276C8.12071 6.4276 9.93744 8.22701 9.93744 10.4473V12.0472H11.1586V10.4473C11.1586 7.5592 8.7953 5.2177 5.8801 5.2177C4.56931 5.2177 3.36995 5.69127 2.4469 6.47503C3.35339 4.77725 5.15356 3.62081 7.22703 3.62081C10.2115 3.62081 12.6313 6.01802 12.6313 8.97539V12.0479H13.8525V8.97539C13.8525 5.35021 10.8861 2.41091 7.22703 2.41091V2.41016Z" fill="black" />
        </g>
        <defs>
          <clipPath id="clip0_58966_103528">
            <rect width="14.4556" height="14.4556" fill="white" />
          </clipPath>
        </defs>
      </svg>
    ),
  },
  {
    id: 4,
    title: "Turn meetings into action",
    badge: "Meet",
    badgeColor: "text-emerald-600",
    mediaType: "image",
    mediaUrl: "/revamp/google/ai4.webp",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15" fill="none">
        <g clip-path="url(#clip0_58966_103548)">
          <path d="M8.28251 8.19768C7.76836 7.84246 7.76143 7.08505 8.26903 6.7205L12.4223 3.73776C13.0201 3.30854 13.8528 3.7349 13.8528 4.47085V10.325C13.8528 11.0534 13.0351 11.4813 12.4358 11.0673L8.28251 8.19768Z" fill="url(#paint0_linear_58966_103548)" />
          <path d="M0.601562 5.34593C0.601562 3.5164 2.08476 2.0332 3.91429 2.0332H8.73281C9.56446 2.0332 10.2386 2.70734 10.2386 3.53899V10.9173C10.2386 11.749 9.56446 12.4231 8.73281 12.4231H2.10735C1.2757 12.4231 0.601562 11.749 0.601562 10.9173V5.34593Z" fill="url(#paint1_radial_58966_103548)" />
          <mask id="mask0_58966_103548" style={{maskType:"luminance"}} maskUnits="userSpaceOnUse" x="0" y="2" width="11" height="11">
            <path d="M0.601562 5.34593C0.601562 3.5164 2.08476 2.0332 3.91429 2.0332H8.73281C9.56446 2.0332 10.2386 2.70734 10.2386 3.53899V10.9173C10.2386 11.749 9.56446 12.4231 8.73281 12.4231H2.10735C1.2757 12.4231 0.601562 11.749 0.601562 10.9173V5.34593Z" fill="white" />
          </mask>
          <g mask="url(#mask0_58966_103548)">
            <g filter="url(#filter0_f_58966_103548)">
              <path d="M5.5625 7.46907L13.8443 2.71094V12.0468L5.5625 7.46907Z" fill="url(#paint2_linear_58966_103548)" />
            </g>
          </g>
          <path d="M2.86069 11.2175C3.44283 11.2175 3.91474 10.7456 3.91474 10.1634C3.91474 9.58129 3.44283 9.10938 2.86069 9.10938C2.27856 9.10938 1.80664 9.58129 1.80664 10.1634C1.80664 10.7456 2.27856 11.2175 2.86069 11.2175Z" fill="white" />
        </g>
        <defs>
          <filter id="filter0_f_58966_103548" x="3.4544" y="0.602835" width="12.4975" height="13.5521" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feFlood flood-opacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="1.05405" result="effect1_foregroundBlur_58966_103548" />
          </filter>
          <linearGradient id="paint0_linear_58966_103548" x1="9.69682" y1="7.86339" x2="17.1053" y2="7.86339" gradientUnits="userSpaceOnUse">
            <stop stop-color="#F6A100" />
            <stop offset="1" stop-color="#FFBE00" />
          </linearGradient>
          <radialGradient id="paint1_radial_58966_103548" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(12.07 7.22817) rotate(180) scale(12.0256 10.2282)">
            <stop offset="0.15" stop-color="#FFE921" />
            <stop offset="1" stop-color="#FEC700" />
          </radialGradient>
          <linearGradient id="paint2_linear_58966_103548" x1="10.2541" y1="6.87594" x2="5.90838" y2="6.86616" gradientUnits="userSpaceOnUse">
            <stop offset="0.15" stop-color="#FFB5E8" />
            <stop offset="1" stop-color="#FFDBF5" stop-opacity="0" />
          </linearGradient>
          <clipPath id="clip0_58966_103548">
            <rect width="14.4556" height="14.4556" fill="white" />
          </clipPath>
        </defs>
      </svg>
    ),
  },
  {
    id: 5,
    title: "Automate everyday work",
    badge: "Studio",
    badgeColor: "text-indigo-600",
    mediaType: "image",
    mediaUrl: "/revamp/google/ai5.webp",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15" fill="none">
        <g clip-path="url(#clip0_58966_103572)">
          <mask id="mask0_58966_103572" style={{maskType:"luminance"}} maskUnits="userSpaceOnUse" x="0" y="0" width="15" height="15">
            <path d="M14.4556 0H0V14.4556H14.4556V0Z" fill="white" />
          </mask>
          <g mask="url(#mask0_58966_103572)">
            <path d="M7.8122 8.36308C7.8122 8.60554 7.61325 8.79993 7.37021 8.82983C5.7668 9.02742 4.49568 10.2888 4.29566 11.8791C4.26555 12.1195 4.06984 12.3181 3.82573 12.3181H1.46308C1.21897 12.3181 1.01895 12.1205 1.034 11.8791C1.25231 8.50834 3.9709 5.81147 7.36806 5.59466C7.61217 5.57863 7.81112 5.77729 7.81112 6.01975V8.36308H7.8122Z" fill="#444746" />
            <path d="M3.82583 2.06445C4.06994 2.06445 4.26567 2.26204 4.29578 2.50343C4.44203 3.66654 5.16039 4.65344 6.16373 5.17787C4.96036 5.45021 3.86992 6.01417 2.96981 6.78956C1.86109 5.6713 1.14273 4.16962 1.03412 2.5045C1.01798 2.26204 1.21801 2.06553 1.4632 2.06553H3.82583V2.06445Z" fill="#444746" />
            <path d="M13.4235 8.36308C13.4235 8.60554 13.2246 8.79993 12.9816 8.82983C11.3781 9.02742 10.107 10.2888 9.907 11.8791C9.87689 12.1195 9.68116 12.3181 9.43705 12.3181H7.07441C6.8303 12.3181 6.63027 12.1205 6.64533 11.8791C6.86363 8.50834 9.58222 5.81147 12.9794 5.59466C13.2235 5.57863 13.4224 5.77729 13.4224 6.01975V8.36308H13.4235Z" fill="#444746" />
            <path d="M9.43521 2.06445C9.67932 2.06445 9.87503 2.26204 9.90514 2.50343C10.0514 3.66654 10.7698 4.65344 11.7731 5.17787C10.5697 5.45021 9.4793 6.01417 8.57919 6.78956C7.47045 5.6713 6.75209 4.16962 6.64349 2.5045C6.62734 2.26204 6.82737 2.06553 7.07257 2.06553H9.43521V2.06445Z" fill="#444746" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_58966_103572">
            <rect width="14.4556" height="14.4556" fill="white" />
          </clipPath>
        </defs>
      </svg>
    ),
  },
  {
    id: 6,
    title: "Go from blank page to brilliance",
    badge: "Docs",
    badgeColor: "text-blue-500",
    mediaType: "image",
    mediaUrl: "/revamp/google/ai6.webp",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15" fill="none">
        <mask id="mask0_58966_103596" style={{maskType:"alpha"}} maskUnits="userSpaceOnUse" x="2" y="0" width="11" height="14">
          <path d="M9.81171 13.8525H4.63677C3.96338 13.8525 3.62676 13.8525 3.35971 13.7468C3.16844 13.671 2.99472 13.5569 2.84926 13.4115C2.70381 13.266 2.5897 13.0923 2.51398 12.901C2.4082 12.6339 2.4082 12.2972 2.4082 11.6239V2.83013C2.4082 2.15674 2.4082 1.82012 2.51391 1.55299C2.58964 1.36173 2.70377 1.18801 2.84924 1.04255C2.9947 0.897093 3.16844 0.782986 3.35971 0.707269C3.62684 0.601563 3.96346 0.601562 4.63677 0.601562H7.52788L11.6532 4.72689C11.7783 4.85195 11.8408 4.91451 11.8889 4.98513C11.9583 5.08734 12.006 5.20271 12.0291 5.32409C12.045 5.40803 12.045 5.49733 12.0449 5.67599C12.0422 9.35899 12.0406 9.39528 12.0405 11.6214C12.0405 12.2964 12.0405 12.634 11.9347 12.9011C11.859 13.0923 11.7449 13.266 11.5994 13.4115C11.454 13.5569 11.2803 13.6711 11.089 13.7468C10.8219 13.8525 10.4852 13.8525 9.81171 13.8525Z" fill="#3186FF" />
        </mask>
        <g mask="url(#mask0_58966_103596)">
          <path d="M12.0407 13.8525H2.4082V0.601562H7.52788L12.0452 5.11892L12.0407 13.8525Z" fill="#3186FF" />
          <g filter="url(#filter0_f_58966_103596)">
            <path d="M3.23633 14.4556H11.217V1.50586H3.23633V14.4556Z" fill="url(#paint0_linear_58966_103596)" />
          </g>
        </g>
        <path d="M11.6698 4.7421C11.4746 4.59536 11.2369 4.5162 10.9926 4.51661H8.493C7.96078 4.51661 7.5293 4.0852 7.5293 3.55291V0.601562L11.6698 4.7421Z" fill="#76BBFF" />
        <path d="M9.1871 8.58203H5.27205C5.02256 8.58203 4.82031 8.78428 4.82031 9.03377C4.82031 9.28325 5.02256 9.4855 5.27205 9.4855H9.1871C9.43658 9.4855 9.63883 9.28325 9.63883 9.03377C9.63883 8.78428 9.43658 8.58203 9.1871 8.58203Z" fill="white" />
        <path d="M7.98247 10.7656H5.27205C5.02256 10.7656 4.82031 10.9679 4.82031 11.2174C4.82031 11.4668 5.02256 11.6691 5.27205 11.6691H7.98247C8.23195 11.6691 8.4342 11.4668 8.4342 11.2174C8.4342 10.9679 8.23195 10.7656 7.98247 10.7656Z" fill="white" />
        <defs>
          <filter id="filter0_f_58966_103596" x="2.33286" y="0.602387" width="9.78741" height="14.7562" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feFlood flood-opacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="0.451736" result="effect1_foregroundBlur_58966_103596" />
          </filter>
          <linearGradient id="paint0_linear_58966_103596" x1="7.22666" y1="4.46323" x2="4.11044" y2="12.9001" gradientUnits="userSpaceOnUse">
            <stop offset="0.33" stop-color="#3186FF" />
            <stop offset="1" stop-color="#A9A8FF" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
];

export default function WorkAIComponent() {
  return (
    <div className="w-full bg-transparent  antialiased container">
      <div className="w-full mx-auto py-8 ">
        {/* Header */}
        <div className="flex items-center gap-3 mb-10">
          <div className="relative w-8 h-8 flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8">
              <path
                d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z"
                style={{ fill: "url(#gemini-spark-grad)" }}
              />
              <defs>
                <linearGradient
                  id="gemini-spark-grad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#4285F4" />
                  <stop offset="40%" stopColor="#9b51e0" />
                  <stop offset="70%" stopColor="#ea4335" />
                  <stop offset="100%" stopColor="#fbbc05" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <h2 className="text-2xl md:text-3xl lg:text-4xl font-normal text-slate-800 tracking-tight">
            AI built for how you actually work
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cardData.map((card) => (
            <div
              key={card.id}
              className="group relative flex flex-col justify-between  rounded-4xl p-4 aspect-5/4 shadow  transition-all duration-300 overflow-hidden border border-white/5"
            >
              <div className="absolute inset-0 bg-black">
                <div className="h-full w-full relative">

                  <Image
                    src={"https://res.cloudinary.com/dltfmxs9j/image/upload/v1782019364/Button_-_Play_video__Get_everyday_AI_help_g850f6.webp"}
                    fill
                    alt="background"
                  />
                </div>
              </div>
              {/* Media Container */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden ">
                {card.mediaType === "video" ? (
                  <>
                    <video
                      src={card.mediaUrl}
                      muted
                      loop
                      playsInline
                      autoPlay
                      className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                    {/* Play Overlay Design */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/25 transition-colors duration-300 pointer-events-none">
                      <div className="w-12 h-12 rounded-full bg-white/95 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                        <svg
                          className="w-4 h-4 fill-current text-slate-800 translate-x-0.5"
                          viewBox="0 0 24 24"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  </>
                ) : (
                  <Image
                    src={card.mediaUrl}
                    alt={card.title}
                    fill
                    className="object-cover "
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                )}
              </div>

              {/* Text Container */}
              <div className="flex flex-col justify-end gap-5 relative  pt-6 px-1">
                <h3 className="text-white font-normal text-base md:text-xl tracking-wide leading-snug">
                  {card.title}
                </h3>

                <button className="flex">
                  <span className="inline-flex items-center gap-1.5 bg-white text-slate-800 text-xs font-medium px-4 py-2 rounded-full shadow-sm">
                    {card.icon}
                    <span className="text-[14px] font-semibold text-slate-700">
                      {card.badge}
                    </span>
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
