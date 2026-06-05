import React from "react";

const services = [
  {
    name: "Gmail",
    icon: (
      <svg
        width="43"
        height="43"
        viewBox="0 0 43 43"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_57267_23964)">
          <path
            d="M1.78809 10.2806V13.8566L5.88923 17.8258L10.7279 20.5614L11.6219 14.5427L10.7279 8.93966L8.22475 7.0623C5.57186 5.07319 1.78809 6.9662 1.78809 10.2806Z"
            fill="#C5221F"
          />
          <path
            d="M32.183 8.93966L31.2891 14.6164L32.183 20.5614L36.5747 18.3868L41.1229 13.8566V10.2806C41.1229 6.9662 37.3391 5.07319 34.6862 7.0623L32.183 8.93966Z"
            fill="#FBBC04"
          />
          <path
            d="M4.47003 35.7595H10.7279V20.5618L1.78809 13.8569V33.0775C1.78809 34.5593 2.98826 35.7595 4.47003 35.7595Z"
            fill="#4285F4"
          />
          <path
            d="M32.1836 35.7595H38.4415C39.9232 35.7595 41.1234 34.5593 41.1234 33.0775V13.8569L32.1836 20.5618V35.7595Z"
            fill="#34A853"
          />
          <path
            d="M21.4553 16.9854L10.7275 8.93958V20.5613L21.4553 28.6072L32.1831 20.5613V8.93958L21.4553 16.9854Z"
            fill="#EA4335"
          />
        </g>
        <defs>
          <clipPath id="clip0_57267_23964">
            <rect width="42.9111" height="42.9111" fill="white" />
          </clipPath>
        </defs>
      </svg>
    ),
  },
  {
    name: "Drive",
    icon: (
      <svg
        width="43"
        height="43"
        viewBox="0 0 43 43"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_57267_23976)">
          <path
            d="M28.6816 27.2663L30.378 33.1152L34.8233 37.9025C35.4245 37.5561 35.9363 37.0532 36.2961 36.4296L40.4263 29.2778C40.7861 28.6565 40.9649 27.9614 40.9649 27.2663L34.6221 26.0371L28.6816 27.2663Z"
            fill="#EA4335"
          />
          <path
            d="M27.5975 4.11419C26.9963 3.76777 26.3057 3.57556 25.586 3.57556H17.3279C16.6127 3.57556 15.9154 3.77224 15.3164 4.11419L17.0954 10.1061L21.4402 14.719L21.4558 14.7503L25.8319 10.0815L27.5975 4.11419Z"
            fill="#188038"
          />
          <path
            d="M14.2303 27.2662L7.89866 25.8135L1.94922 27.2662C1.94922 27.959 2.12801 28.6519 2.48561 29.2754L6.6158 36.4295C6.97563 37.0508 7.48743 37.5537 8.08863 37.9023L12.4669 33.3922L14.2303 27.2662Z"
            fill="#1967D2"
          />
          <path
            d="M34.7473 15.4208L29.0705 5.58697C28.7107 4.96342 28.1989 4.46055 27.5977 4.11414L21.4561 14.7503L28.6817 27.266H40.9627C40.9627 26.5709 40.7839 25.8781 40.4241 25.2546L34.7473 15.4208Z"
            fill="#FBBC04"
          />
          <path
            d="M28.6817 27.2661H14.2305L8.08887 37.9023C8.69007 38.2487 9.38067 38.4409 10.1003 38.4409H32.8097C33.5293 38.4409 34.2199 38.2487 34.8211 37.9023L28.6817 27.2661Z"
            fill="#4285F4"
          />
          <path
            d="M21.4559 14.7503L15.3165 4.11414C14.7153 4.46055 14.2057 4.96118 13.8459 5.5825L2.48561 25.2613C2.12801 25.8826 1.94922 26.5754 1.94922 27.266H14.2303L21.4559 14.7503Z"
            fill="#34A853"
          />
        </g>
        <defs>
          <clipPath id="clip0_57267_23976">
            <rect width="42.9111" height="42.9111" fill="white" />
          </clipPath>
        </defs>
      </svg>
    ),
  },
  {
    name: "Meet",
    icon: (
      <svg
        width="43"
        height="43"
        viewBox="0 0 43 43"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_57267_23989)">
          <path
            d="M24.1377 21.4554L27.9505 25.8135L33.0775 29.0542L33.9715 21.4844L33.0775 14.0465L27.8522 16.9251L24.1377 21.4554Z"
            fill="#188038"
          />
          <path
            d="M2.01172 28.3839V34.8653C2.01172 36.3471 3.21189 37.5472 4.69366 37.5472H11.175L12.516 32.6482L11.175 28.3839L6.72747 27.043L2.01172 28.3839Z"
            fill="#1967D2"
          />
          <path
            d="M11.175 5.36414L2.01172 14.5274L6.72747 15.8684L11.175 14.5274L12.4937 10.319L11.175 5.36414Z"
            fill="#EA4335"
          />
          <path
            d="M11.175 14.5272H2.01172V28.3839H11.175V14.5272Z"
            fill="#4285F4"
          />
          <path
            d="M38.9315 9.24353L33.0781 14.0464V29.0542L38.9561 34.0537C39.8366 34.7421 41.124 34.1141 41.124 32.9966V10.2805C41.124 9.14742 39.8076 8.52611 38.9315 9.24353Z"
            fill="#34A853"
          />
          <path
            d="M24.1375 21.4554V28.3838H11.1748V37.5471H30.3954C31.8772 37.5471 33.0773 36.3469 33.0773 34.8652V29.0543L24.1375 21.4554Z"
            fill="#34A853"
          />
          <path
            d="M30.3954 5.36414H11.1748V14.5274H24.1375V21.4558L33.0773 14.0469V8.04608C33.0773 6.56431 31.8772 5.36414 30.3954 5.36414Z"
            fill="#FBBC04"
          />
        </g>
        <defs>
          <clipPath id="clip0_57267_23989">
            <rect width="42.9111" height="42.9111" fill="white" />
          </clipPath>
        </defs>
      </svg>
    ),
  },
  {
    name: "Calendar",
    icon: (
      <svg
        width="43"
        height="43"
        viewBox="0 0 43 43"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_57267_24003)">
          <path
            d="M30.3947 12.5154L22.3489 11.6215L12.5151 12.5154L11.6211 21.4553L12.5151 30.3951L21.4549 31.5125L30.3947 30.3951L31.2887 21.2318L30.3947 12.5154Z"
            fill="white"
          />
          <path
            d="M16.1832 26.3858C15.515 25.9344 15.0524 25.2751 14.7998 24.4034L16.3509 23.7642C16.4917 24.3006 16.7375 24.7163 17.0884 25.0113C17.437 25.3063 17.8617 25.4516 18.3579 25.4516C18.8652 25.4516 19.301 25.2974 19.6653 24.989C20.0296 24.6806 20.2129 24.2872 20.2129 23.8112C20.2129 23.3239 20.0207 22.9261 19.6362 22.6177C19.2518 22.3093 18.7691 22.1551 18.1925 22.1551H17.2962V20.6196H18.1008C18.597 20.6196 19.0149 20.4855 19.3546 20.2174C19.6944 19.9492 19.8642 19.5826 19.8642 19.1155C19.8642 18.6998 19.7122 18.369 19.4083 18.121C19.1043 17.8729 18.7199 17.7477 18.2528 17.7477C17.7969 17.7477 17.4348 17.8684 17.1666 18.112C16.8984 18.3556 16.704 18.6551 16.5811 19.0082L15.0456 18.369C15.249 17.7924 15.6223 17.2829 16.1698 16.8426C16.7174 16.4023 17.4169 16.181 18.2662 16.181C18.8942 16.181 19.4597 16.3017 19.9603 16.5453C20.4609 16.7889 20.8543 17.1264 21.1381 17.5555C21.422 17.9869 21.5628 18.4696 21.5628 19.006C21.5628 19.5536 21.4309 20.0162 21.1672 20.3962C20.9035 20.7761 20.5794 21.0666 20.195 21.27V21.3617C20.7023 21.574 21.1158 21.898 21.4421 22.3339C21.7662 22.7697 21.9293 23.2904 21.9293 23.8983C21.9293 24.5062 21.7751 25.0493 21.4667 25.5254C21.1582 26.0014 20.7314 26.3769 20.1905 26.6496C19.6474 26.9222 19.0373 27.0608 18.3601 27.0608C17.5756 27.063 16.8515 26.8373 16.1832 26.3858Z"
            fill="#1A73E8"
          />
          <path
            d="M25.7019 18.6887L24.0078 19.9201L23.1562 18.6283L26.2114 16.4247H27.3825V26.8195H25.7019V18.6887Z"
            fill="#1A73E8"
          />
          <path
            d="M30.3954 38.4411L38.4412 30.3953L34.4183 28.6073L30.3954 30.3953L28.6074 34.4182L30.3954 38.4411Z"
            fill="#EA4335"
          />
          <path
            d="M10.7275 34.4182L12.5155 38.4411H30.3951V30.3953H12.5155L10.7275 34.4182Z"
            fill="#34A853"
          />
          <path
            d="M7.15167 4.47009C5.6699 4.47009 4.46973 5.67026 4.46973 7.15204V30.3956L8.49264 32.1835L12.5156 30.3956V12.5159H30.3952L32.1831 8.49301L30.3952 4.47009H7.15167Z"
            fill="#4285F4"
          />
          <path
            d="M4.46973 30.3953V35.7592C4.46973 37.2409 5.6699 38.4411 7.15167 38.4411H12.5156V30.3953H4.46973Z"
            fill="#188038"
          />
          <path
            d="M30.3955 12.5159V30.3955H38.4413V12.5159L34.4184 10.7279L30.3955 12.5159Z"
            fill="#FBBC04"
          />
          <path
            d="M38.4413 12.5159V7.15204C38.4413 5.67026 37.2412 4.47009 35.7594 4.47009H30.3955V12.5159H38.4413Z"
            fill="#1967D2"
          />
        </g>
        <defs>
          <clipPath id="clip0_57267_24003">
            <rect width="42.9111" height="42.9111" fill="white" />
          </clipPath>
        </defs>
      </svg>
    ),
  },
  {
    name: "Chat",
    icon: (
      <svg
        width="43"
        height="43"
        viewBox="0 0 43 43"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_57267_24019)">
          <mask
            id="mask0_57267_24019"
            style={{ maskType: "luminance" }}
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="43"
            height="43"
          >
            <path d="M42.9111 0H0V42.9111H42.9111V0Z" fill="white" />
          </mask>
          <g mask="url(#mask0_57267_24019)">
            <path
              d="M39.8985 13.3936L35.7414 14.2026L31.3051 13.3936L30.3418 8.8365L31.3051 4.80017L39.8985 13.3936Z"
              fill="#E94335"
            />
            <path
              d="M31.3052 13.3937V26.5978H16.0047L11.6041 30.9984L11.0342 33.0546L11.6041 35.189V40.2958C11.6041 41.5318 13.0993 42.1508 13.9731 41.277L20.0612 35.189H37.382C38.77 35.189 39.8964 34.0625 39.8964 32.6746V13.3937H31.303H31.3052Z"
              fill="#34A753"
            />
            <path
              d="M11.6061 26.5952L6.99315 27.2009L3.0127 26.5952V13.3934L7.30604 12.7028L11.6061 13.3934V26.5952Z"
              fill="#4284F3"
            />
            <path
              d="M11.6061 13.3935H3.0127V7.31669C3.0127 5.92879 4.13911 4.80237 5.52702 4.80237H11.6039L12.3928 8.87222L11.6039 13.3935H11.6061Z"
              fill="#1967D1"
            />
            <path
              d="M3.01074 32.5069V26.5955H11.6041V35.1889H5.69269C4.21315 35.1889 3.01074 33.9864 3.01074 32.5069Z"
              fill="#188038"
            />
            <path
              d="M31.3056 13.3937V4.80029H11.6045V13.3937H31.3056Z"
              fill="#FABB04"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_57267_24019">
            <rect width="42.9111" height="42.9111" fill="white" />
          </clipPath>
        </defs>
      </svg>
    ),
  },
  {
    name: "Gemini",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="43"
        height="43"
        viewBox="0 0 32 32"
      >
        <path d="M0 0h32v32H0z" fill="none" />
        <defs>
          <path
            id="SVG8iAahc8M"
            fill="#fff"
            d="M57.067 28.61q-7.396-3.184-12.945-8.732q-5.547-5.546-8.732-12.944a38.4 38.4 0 0 1-1.97-5.824A1.464 1.464 0 0 0 32 .001c-.671 0-1.255.458-1.419 1.11a38.4 38.4 0 0 1-1.971 5.823q-3.186 7.397-8.732 12.944q-5.548 5.548-12.945 8.732a38.4 38.4 0 0 1-5.824 1.972A1.464 1.464 0 0 0 0 32c0 .67.458 1.255 1.11 1.418a38.4 38.4 0 0 1 5.823 1.972q7.396 3.184 12.945 8.732q5.55 5.546 8.732 12.944a38.4 38.4 0 0 1 1.971 5.824c.164.65.749 1.11 1.419 1.11s1.255-.458 1.419-1.11a38.4 38.4 0 0 1 1.971-5.823q3.185-7.395 8.732-12.944q5.548-5.548 12.945-8.732a38.4 38.4 0 0 1 5.824-1.972A1.464 1.464 0 0 0 64 32.001c0-.672-.458-1.255-1.11-1.42a38.4 38.4 0 0 1-5.823-1.97"
          />
        </defs>
        <g fill="none">
          <g mask="url(#SVGrwDDMAfw)" transform="translate(2 2)scale(.4375)">
            <use href="#SVG8iAahc8M" />
            <g filter="url(#SVG4022te6D)">
              <ellipse
                cx="14.208"
                cy="16.716"
                fill="#ffe432"
                rx="14.208"
                ry="16.716"
                transform="rotate(19.552 -43.96 -16.268)"
              />
            </g>
            <g filter="url(#SVGfWehPcwe)">
              <ellipse
                cx="27.054"
                cy="2.551"
                fill="#fc413d"
                rx="18.394"
                ry="18.799"
              />
            </g>
            <g filter="url(#SVGOVrG7dor)">
              <ellipse
                cx="19.224"
                cy="24.904"
                fill="#00b95c"
                rx="19.224"
                ry="24.904"
                transform="rotate(-2.799 667.58 51.694)"
              />
            </g>
            <g filter="url(#SVGOVrG7dor)">
              <ellipse
                cx="18.843"
                cy="20.744"
                fill="#00b95c"
                rx="18.843"
                ry="20.744"
                transform="rotate(-31.317 81.174 36.482)"
              />
            </g>
            <g filter="url(#SVGZfuD4bKL)">
              <ellipse
                cx="66.462"
                cy="24.977"
                fill="#3186ff"
                rx="18.093"
                ry="17.423"
              />
            </g>
            <g filter="url(#SVGZWZ8re1E)">
              <ellipse
                cx="20.929"
                cy="22.075"
                fill="#fbbc04"
                rx="20.929"
                ry="22.075"
                transform="rotate(37.251 9.618 -7.898)"
              />
            </g>
            <g filter="url(#SVG5frwbcHz)">
              <ellipse
                cx="24.131"
                cy="22.292"
                fill="#3186ff"
                rx="24.131"
                ry="22.292"
                transform="rotate(34.51 19.317 63.957)"
              />
            </g>
            <g filter="url(#SVGQLeO6cNv)">
              <path
                fill="#749bff"
                d="M54.226-2.304c2.794 3.799-.797 11.184-8.02 16.497c-7.222 5.312-15.342 6.539-18.136 2.74S28.866 5.75 36.09.436c7.223-5.312 15.343-6.539 18.136-2.74"
              />
            </g>
            <g filter="url(#SVG0Tg9pchZ)">
              <ellipse
                cx="27.585"
                cy="17.148"
                fill="#fc413d"
                rx="27.585"
                ry="17.148"
                transform="rotate(-42.847 5.973 20.37)"
              />
            </g>
            <g filter="url(#SVG2faIRbvE)">
              <ellipse
                cx="14.782"
                cy="8.596"
                fill="#ffee48"
                rx="14.782"
                ry="8.596"
                transform="rotate(35.592 -44.338 25.191)"
              />
            </g>
          </g>
          <defs>
            <filter
              id="SVG4022te6D"
              width="38.868"
              height="42.756"
              x="-19.618"
              y="12.903"
              color-interpolation-filters="sRGB"
              filterUnits="userSpaceOnUse"
            >
              <feGaussianBlur stdDeviation="2.46" />
            </filter>
            <filter
              id="SVGfWehPcwe"
              width="84.353"
              height="85.162"
              x="-15.122"
              y="-40.03"
              color-interpolation-filters="sRGB"
              filterUnits="userSpaceOnUse"
            >
              <feGaussianBlur stdDeviation="11.891" />
            </filter>
            <filter
              id="SVGOVrG7dor"
              width="78.916"
              height="90.22"
              x="-20.768"
              y="11.483"
              color-interpolation-filters="sRGB"
              filterUnits="userSpaceOnUse"
            >
              <feGaussianBlur stdDeviation="10.109" />
            </filter>
            <filter
              id="SVGZfuD4bKL"
              width="74.611"
              height="73.27"
              x="29.156"
              y="-11.658"
              color-interpolation-filters="sRGB"
              filterUnits="userSpaceOnUse"
            >
              <feGaussianBlur stdDeviation="9.606" />
            </filter>
            <filter
              id="SVGZWZ8re1E"
              width="77.538"
              height="78.151"
              x="-38.291"
              y="-16.269"
              color-interpolation-filters="sRGB"
              filterUnits="userSpaceOnUse"
            >
              <feGaussianBlur stdDeviation="8.706" />
            </filter>
            <filter
              id="SVG5frwbcHz"
              width="78.218"
              height="76.898"
              x="7.78"
              y="-6.098"
              color-interpolation-filters="sRGB"
              filterUnits="userSpaceOnUse"
            >
              <feGaussianBlur stdDeviation="7.775" />
            </filter>
            <filter
              id="SVGQLeO6cNv"
              width="55.879"
              height="51.479"
              x="13.208"
              y="-18.425"
              color-interpolation-filters="sRGB"
              filterUnits="userSpaceOnUse"
            >
              <feGaussianBlur stdDeviation="6.957" />
            </filter>
            <filter
              id="SVG0Tg9pchZ"
              width="70.203"
              height="68.674"
              x="-15.474"
              y="-31.027"
              color-interpolation-filters="sRGB"
              filterUnits="userSpaceOnUse"
            >
              <feGaussianBlur stdDeviation="5.876" />
            </filter>
            <filter
              id="SVG2faIRbvE"
              width="55.137"
              height="51.261"
              x="-14.173"
              y="20.474"
              color-interpolation-filters="sRGB"
              filterUnits="userSpaceOnUse"
            >
              <feGaussianBlur stdDeviation="7.273" />
            </filter>
            <mask
              id="SVGrwDDMAfw"
              width="64"
              height="64"
              x="0"
              y="0"
              maskUnits="userSpaceOnUse"
            >
              <use href="#SVG8iAahc8M" />
            </mask>
          </defs>
        </g>
      </svg>
    ),
  },
  {
    name: "Docs",
    icon: (
      <svg
        width="43"
        height="43"
        viewBox="0 0 43 43"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_57267_24037)">
          <path
            d="M29.9495 21.9028H12.9639V25.0318H29.9495V21.9028Z"
            fill="white"
          />
          <path
            d="M25.4796 27.2666H12.9639V30.3955H25.4796V27.2666Z"
            fill="white"
          />
          <path
            d="M25.926 11.6219L31.3189 12.641L35.7597 11.6219L25.926 1.78809L24.5693 6.4502L25.926 11.6219Z"
            fill="#1967D2"
          />
          <path
            d="M29.9495 16.5386H12.9639V19.6675H29.9495V16.5386Z"
            fill="white"
          />
          <path
            d="M25.926 11.6219V1.78809H9.83429C8.35251 1.78809 7.15234 2.98826 7.15234 4.47003V38.4413C7.15234 39.9231 8.35251 41.1233 9.83429 41.1233H33.0778C34.5596 41.1233 35.7597 39.9231 35.7597 38.4413V11.6219H25.926ZM25.032 29.9485H13.4102V27.7135H25.032V29.9485ZM29.5019 24.5846H13.4102V22.3497H29.5019V24.5846ZM29.5019 19.2207H13.4102V16.9858H29.5019V19.2207Z"
            fill="#4285F4"
          />
        </g>
        <defs>
          <clipPath id="clip0_57267_24037">
            <rect width="42.9111" height="42.9111" fill="white" />
          </clipPath>
        </defs>
      </svg>
    ),
  },
  {
    name: "Sheets",
    icon: (
      <svg
        width="43"
        height="43"
        viewBox="0 0 43 43"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_57267_24048)">
          <path
            d="M25.9262 1.78809L35.76 11.6219L30.8431 12.5159L25.9262 11.6219L25.0322 6.70498L25.9262 1.78809Z"
            fill="#188038"
          />
          <path
            d="M25.926 11.6219V1.78809H9.83429C8.35251 1.78809 7.15234 2.98826 7.15234 4.47003V38.4413C7.15234 39.9231 8.35251 41.1233 9.83429 41.1233H33.0778C34.5596 41.1233 35.7597 39.9231 35.7597 38.4413V11.6219H25.926Z"
            fill="#34A853"
          />
          <path
            d="M12.5156 16.9854V29.9481H30.3953V16.9854H12.5156ZM20.338 27.7131H14.7506V24.5842H20.338V27.7131ZM20.338 22.3492H14.7506V19.2203H20.338V22.3492ZM28.1603 27.7131H22.5729V24.5842H28.1603V27.7131ZM28.1603 22.3492H22.5729V19.2203H28.1603V22.3492Z"
            fill="white"
          />
        </g>
        <defs>
          <clipPath id="clip0_57267_24048">
            <rect width="42.9111" height="42.9111" fill="white" />
          </clipPath>
        </defs>
      </svg>
    ),
  },
  {
    name: "Slides",
    icon: (
      <svg
        width="43"
        height="43"
        viewBox="0 0 43 43"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_57267_24057)">
          <path
            d="M25.9252 1.78809L35.759 11.6219L30.8421 12.5159L25.9252 11.6219L25.0312 7.15197L25.9252 1.78809Z"
            fill="#F29900"
          />
          <path
            d="M25.925 11.6216V1.78784H9.83331C8.35154 1.78784 7.15137 2.98801 7.15137 4.46979V38.4411C7.15137 39.9229 8.35154 41.123 9.83331 41.123H33.0768C34.5586 41.123 35.7588 39.9229 35.7588 38.4411V11.6216H25.925Z"
            fill="#FBBC04"
          />
          <path
            d="M12.5156 16.9861V29.0548H30.3953V16.9861H12.5156ZM28.1603 26.8199H14.7506V19.221H28.1603V26.8199Z"
            fill="white"
          />
        </g>
        <defs>
          <clipPath id="clip0_57267_24057">
            <rect width="42.9111" height="42.9111" fill="white" />
          </clipPath>
        </defs>
      </svg>
    ),
  },
  {
    name: "Vids",
    icon: (
      <svg
        width="43"
        height="43"
        viewBox="0 0 43 43"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_57267_24066)">
          <path
            d="M33.0778 41.1233H9.83429C8.35251 41.1233 7.15234 39.9231 7.15234 38.4413V4.47003C7.15234 2.98826 8.35251 1.78809 9.83429 1.78809H25.926L35.7597 11.6219V38.4413C35.7597 39.9231 34.5596 41.1233 33.0778 41.1233Z"
            fill="#A142F4"
          />
          <path
            d="M25.9258 1.78809L35.7596 11.6219H25.9258V1.78809Z"
            fill="#7627BB"
          />
          <path
            d="M18.1031 19.0886L24.8415 23.0198L18.1031 26.9511V19.0886ZM15.8682 15.1975V30.8422L29.2779 23.0198L15.8682 15.1975Z"
            fill="white"
          />
        </g>
        <defs>
          <clipPath id="clip0_57267_24066">
            <rect width="42.9111" height="42.9111" fill="white" />
          </clipPath>
        </defs>
      </svg>
    ),
  },
  {
    name: "Keep",
    icon: (
      <svg
        width="43"
        height="43"
        viewBox="0 0 43 43"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_57267_24075)">
          <path
            d="M25.925 11.6216L31.3179 12.6408L35.7588 11.6216L25.925 1.78772L24.5684 6.44996L25.925 11.6216Z"
            fill="#F29900"
          />
          <path
            d="M25.925 11.6215V1.78772H9.83331C8.35154 1.78772 7.15137 2.98789 7.15137 4.46966V38.441C7.15137 39.9227 8.35154 41.1229 9.83331 41.1229H33.0768C34.5586 41.1229 35.7588 39.9227 35.7588 38.441V11.6215H25.925Z"
            fill="#FBBC04"
          />
          <path
            d="M24.5843 30.3951H18.3265V28.1601H24.5843V30.3951ZM24.5508 25.9252H18.36C16.7285 24.8971 15.6445 23.0801 15.6445 21.0083C15.6445 17.7989 18.246 15.1974 21.4554 15.1974C24.6648 15.1974 27.2663 17.7989 27.2663 21.0083C27.2663 23.0801 26.1823 24.8971 24.5508 25.9252Z"
            fill="white"
          />
        </g>
        <defs>
          <clipPath id="clip0_57267_24075">
            <rect width="42.9111" height="42.9111" fill="white" />
          </clipPath>
        </defs>
      </svg>
    ),
  },
  {
    name: "Sites",
    icon: (
      <svg
        width="43"
        height="43"
        viewBox="0 0 43 43"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_57267_24084)">
          <path
            d="M25.925 11.6215L31.3179 12.6407L35.7588 11.6215L25.925 1.78772L24.5684 6.44983L25.925 11.6215Z"
            fill="#354287"
          />
          <path
            d="M25.925 11.6214V1.7876H9.83331C8.35154 1.7876 7.15137 2.98777 7.15137 4.46954V38.4408C7.15137 39.9226 8.35154 41.1228 9.83331 41.1228H33.0768C34.5586 41.1228 35.7588 39.9226 35.7588 38.4408V11.6214H25.925Z"
            fill="#4758B5"
          />
          <path
            d="M25.0309 29.0543H13.4092V21.4555H25.0309V29.0543ZM29.5008 29.0543H27.2659V21.4555H29.5008V29.0543ZM29.5008 19.2205H13.4092V16.9856H29.5008V19.2205Z"
            fill="white"
          />
        </g>
        <defs>
          <clipPath id="clip0_57267_24084">
            <rect width="42.9111" height="42.9111" fill="white" />
          </clipPath>
        </defs>
      </svg>
    ),
  },
  {
    name: "Forms",
    icon: (
      <svg
        width="43"
        height="43"
        viewBox="0 0 43 43"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_57267_24093)">
          <path
            d="M25.926 11.6214L31.3189 12.6405L35.7597 11.6214L25.926 1.7876L24.5693 6.44971L25.926 11.6214Z"
            fill="#56368A"
          />
          <path
            d="M25.926 11.6214V1.7876H9.83429C8.35251 1.7876 7.15234 2.98777 7.15234 4.46954V38.4408C7.15234 39.9226 8.35251 41.1228 9.83429 41.1228H33.0778C34.5596 41.1228 35.7597 39.9226 35.7597 38.4408V11.6214H25.926Z"
            fill="#7248B9"
          />
          <path
            d="M14.7511 30.1719C14.0114 30.1719 13.4102 29.5707 13.4102 28.831C13.4102 28.0912 14.0114 27.49 14.7511 27.49C15.4909 27.49 16.0921 28.0912 16.0921 28.831C16.0921 29.5707 15.4909 30.1719 14.7511 30.1719ZM14.7511 24.808C14.0114 24.808 13.4102 24.2068 13.4102 23.4671C13.4102 22.7273 14.0114 22.1261 14.7511 22.1261C15.4909 22.1261 16.0921 22.7273 16.0921 23.4671C16.0921 24.2068 15.4909 24.808 14.7511 24.808ZM14.7511 19.4442C14.0114 19.4442 13.4102 18.8429 13.4102 18.1032C13.4102 17.3634 14.0114 16.7622 14.7511 16.7622C15.4909 16.7622 16.0921 17.3634 16.0921 18.1032C16.0921 18.8429 15.4909 19.4442 14.7511 19.4442ZM29.5018 29.9484H18.3271V27.7135H29.5018V29.9484ZM29.5018 24.5845H18.3271V22.3496H29.5018V24.5845ZM29.5018 19.2207H18.3271V16.9857H29.5018V19.2207Z"
            fill="white"
          />
        </g>
        <defs>
          <clipPath id="clip0_57267_24093">
            <rect width="42.9111" height="42.9111" fill="white" />
          </clipPath>
        </defs>
      </svg>
    ),
  },
  {
    name: "Tasks",
    icon: (
      <svg
        width="43"
        height="43"
        viewBox="0 0 43 43"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_57267_24102)">
          <path
            d="M32.9305 7.74609L29.9491 9.38655L28.4785 12.1981L29.9491 15.6444L32.7383 18.6661L35.76 16.9854L37.6128 13.7916L35.76 9.83354L32.9305 7.74609Z"
            fill="#0066DA"
          />
          <path
            d="M21.4066 19.27L28.478 12.1986C30.561 13.781 32.0919 16.0494 32.7378 18.6666L23.0359 28.3685C22.162 29.2424 20.7473 29.2424 19.8757 28.3685L13.334 21.8268C12.6367 21.1295 12.6367 19.9964 13.334 19.2991L16.121 16.5121C16.8183 15.8148 17.9514 15.8148 18.6487 16.5121L21.4066 19.27ZM40.7524 8.12207L37.9162 5.28591C37.2189 4.58861 36.0858 4.58861 35.3885 5.28591L32.93 7.74436C34.8946 9.38929 36.4993 11.4499 37.6123 13.7899L40.7524 10.6498C41.4519 9.95249 41.4519 8.82161 40.7524 8.12207ZM33.0776 21.4558C33.0776 27.8746 27.8746 33.0776 21.4558 33.0776C15.037 33.0776 9.83404 27.8746 9.83404 21.4558C9.83404 15.037 15.037 9.83404 21.4558 9.83404C24.0953 9.83404 26.5269 10.7146 28.478 12.1986L32.93 7.74659C29.8257 5.14511 25.8251 3.57617 21.4558 3.57617C11.5818 3.57617 3.57617 11.5818 3.57617 21.4558C3.57617 31.3298 11.5818 39.3354 21.4558 39.3354C31.3298 39.3354 39.3354 31.3298 39.3354 21.4558C39.3354 18.7135 38.7163 16.1143 37.6123 13.7921L32.7378 18.6666C32.9591 19.5606 33.0776 20.4948 33.0776 21.4558Z"
            fill="#2684FC"
          />
        </g>
        <defs>
          <clipPath id="clip0_57267_24102">
            <rect width="42.9111" height="42.9111" fill="white" />
          </clipPath>
        </defs>
      </svg>
    ),
  },
  {
    name: "NotebookLM",
    icon: (
      <svg
        width="43"
        height="43"
        viewBox="0 0 43 43"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M21.4557 7.15137C10.5938 7.15137 1.78809 15.8744 1.78809 26.6379V35.7588H5.41318V35.0391C5.41318 30.6743 8.98464 27.1363 13.3897 27.1363C17.7948 27.1363 21.3663 30.6743 21.3663 35.0391V35.7588H24.9914V35.0391C24.9914 28.6918 19.7973 23.5448 13.3897 23.5448C10.8955 23.5448 8.58458 24.3247 6.69157 25.6523C8.67174 21.7523 12.7483 19.0771 17.4573 19.0771C24.1086 19.0771 29.5015 24.4186 29.5015 31.0095V35.7588H33.1266V31.0095C33.1266 22.4362 26.1111 15.4855 17.4573 15.4855C13.5663 15.4855 10.006 16.8913 7.26596 19.2179C9.95684 14.1781 15.3006 10.7452 21.4557 10.7452C30.315 10.7452 37.4982 17.8613 37.4982 26.6402V35.761H41.1233V26.6402C41.1233 15.8789 32.3175 7.1536 21.4557 7.1536V7.15137Z"
          fill="black"
        />
      </svg>
    ),
  },
  {
    name: "AppSheet",
    icon: (
      <svg
        width="43"
        height="43"
        viewBox="0 0 43 43"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_57267_24119)">
          <path
            d="M36.6606 6.48145H27.1822L23.3582 11.9146L21.083 17.2986L27.1822 17.987L33.5161 17.3232L38.2184 9.18127C38.9135 7.9811 38.0463 6.48145 36.6606 6.48145Z"
            fill="#1967D2"
          />
          <path
            d="M4.69598 9.18797L8.6362 15.942C9.11895 16.7689 10.004 17.2785 10.9628 17.2807L21.0849 17.3009L27.1841 6.48145H6.25151C4.86137 6.48145 3.99644 7.9878 4.69598 9.18797Z"
            fill="#4285F4"
          />
          <path
            d="M23.0919 35.5269C22.4058 36.7203 20.6894 36.7337 19.9854 35.5514L16.063 28.9673C15.5669 28.1359 15.5557 27.1033 16.0317 26.2607L21.0827 17.2986L33.5158 17.3232L23.0919 35.5269Z"
            fill="#4285F4"
          />
        </g>
        <defs>
          <clipPath id="clip0_57267_24119">
            <rect width="42.9111" height="42.9111" fill="white" />
          </clipPath>
        </defs>
      </svg>
    ),
  },
];

export default function WorkspaceServices() {
  return (
    <section className="w-full min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 py-16 px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center">
      <div className="container w-full text-center">
        {/* Main Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-slate-800 tracking-tight mb-16">
          What’s Included in Our Google Services?
        </h2>

        {/* Value Propositions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 mb-20 text-center">
          {/* Card 1 */}
          <div className="flex flex-col items-center max-w-sm mx-auto">
            <h3 className="text-xl lg:text-2xl font-medium text-slate-800 mb-3">
              Built-in Gemini AI
            </h3>
            <p className="text-sm lg:text-base text-slate-500 leading-relaxed">
              Work faster with Gemini AI integrated across Google Workspace to
              help draft emails, summarize content, generate ideas, and automate
              repetitive tasks
            </p>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col items-center max-w-sm mx-auto">
            <h3 className="text-xl lg:text-2xl font-medium text-slate-800 mb-3">
              Cloud-First Collaboration
            </h3>
            <p className="text-sm lg:text-base text-slate-500 leading-relaxed">
              Collaborate in real time across Gmail, Docs, Sheets, Slides, Meet,
              and Drive from any device with tools that stay automatically
              updated and connected.
            </p>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col items-center max-w-sm mx-auto">
            <h3 className="text-xl lg:text-2xl font-medium text-slate-800 mb-3">
              Enterprise-grade security
            </h3>
            <p className="text-sm lg:text-base text-slate-500 leading-relaxed">
              Protect business emails, files, and communications with advanced
              security controls, data protection policies, access management,
              and compliance-focused infrastructure.
            </p>
          </div>
        </div>

        {/* Divider text */}
        <div className="mb-10">
          <h4 className="text-lg lg:text-xl font-medium text-slate-800">
            Google Workspace includes:
          </h4>
        </div>

        {/* Icons Grid */}
        <div className="flex gap-8 items-center  justify-center ">
          {services.map((service, index) => (
            <div
              key={index}
              className="flex flex-col items-center space-y-2 group cursor-pointer"
            >
              <div className="transition-transform duration-200 group-hover:scale-110">
                {service.icon}
              </div>
              <span className="text-xs text-nowrap lg:text-sm text-slate-600 font-medium text-center wrap-break-words max-w-[70px]">
                {service.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
