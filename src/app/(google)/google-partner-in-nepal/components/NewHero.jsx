"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import Modal from "@/components/reusables/Modal";
import "../index.css";

export default function NewHero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const productIcons = [
    {
      name: "CRM",
      color: "text-blue-600",
      path: "M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101",
      icon: (
        <svg
          width="61"
          height="61"
          viewBox="0 0 61 61"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="30.1284"
            cy="30.1281"
            r="29.3138"
            fill="white"
            stroke="#E5E5E5"
            stroke-width="1.62854"
          />
          <path
            d="M38.7461 21.7466H45.0794V40.08C45.0794 41.1845 44.1839 42.08 43.0794 42.08H39.7461C39.4809 42.08 39.2265 41.9746 39.039 41.7871C38.8514 41.5995 38.7461 41.3452 38.7461 41.08V21.7466Z"
            fill="url(#paint0_linear_57148_16836)"
          />
          <path
            d="M22.0794 21.7466H15.7461V40.08C15.7461 41.1845 16.6416 42.08 17.7461 42.08H21.0794C21.3446 42.08 21.599 41.9746 21.7865 41.7871C21.9741 41.5995 22.0794 41.3452 22.0794 41.08V21.7466Z"
            fill="#FC413D"
          />
          <path
            d="M20.9505 19.4893C19.6116 18.364 17.6141 18.537 16.4888 19.8758C15.3635 21.2145 15.5365 23.212 16.8753 24.3375L29.555 34.9956C29.7952 35.1976 30.099 35.3083 30.4129 35.3083C30.7267 35.3083 31.0305 35.1976 31.2708 34.9956L43.9505 24.3373C45.2891 23.212 45.4621 21.2145 44.3368 19.8756C43.2115 18.537 41.214 18.364 39.8753 19.4893L30.4128 27.4433L20.9505 19.4893Z"
            fill="url(#paint1_linear_57148_16836)"
          />
          <defs>
            <linearGradient
              id="paint0_linear_57148_16836"
              x1="41.9128"
              y1="21.7466"
              x2="41.9128"
              y2="42.08"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#60D673" />
              <stop offset="0.17" stopColor="#42C868" />
              <stop offset="0.39" stopColor="#0EBC5F" />
              <stop offset="0.62" stopColor="#00A9BB" />
              <stop offset="0.86" stopColor="#3C90FF" />
              <stop offset="1" stopColor="#3186FF" />
            </linearGradient>
            <linearGradient
              id="paint1_linear_57148_16836"
              x1="15.7461"
              y1="22.1016"
              x2="45.0795"
              y2="22.1016"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0.08" stopColor="#FF63A0" />
              <stop offset="0.3" stopColor="#FC413D" />
              <stop offset="0.5" stopColor="#FC413D" />
              <stop offset="0.65" stopColor="#FC413D" />
              <stop offset="0.72" stopColor="#FC5C30" />
              <stop offset="0.86" stopColor="#FEB10C" />
              <stop offset="0.91" stopColor="#FEC700" />
              <stop offset="0.96" stopColor="#FFDB0F" />
            </linearGradient>
          </defs>
        </svg>
      ),
      link: "/zoho-crm/",
    },
    {
      name: "Mail",
      color: "text-sky-500",
      path: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
      icon: (
        <svg
          width="61"
          height="61"
          viewBox="0 0 61 61"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="30.1284"
            cy="30.1281"
            r="29.3138"
            fill="white"
            stroke="#E5E5E5"
            stroke-width="1.62854"
          />
          <mask
            id="mask0_57148_16849"
            style={{ maskType: "alpha" }}
            maskUnits="userSpaceOnUse"
            x="16"
            y="15"
            width="29"
            height="27"
          >
            <path
              d="M25.0089 18.7612C27.4466 14.539 33.5411 14.5388 35.9788 18.7612L43.4843 31.7612C45.9219 35.9835 42.8748 41.2613 37.9993 41.2613H22.9884C18.1129 41.2613 15.0658 35.9835 17.5034 31.7612L25.0089 18.7612Z"
              fill="#B43333"
            />
          </mask>
          <g mask="url(#mask0_57148_16849)">
            <path
              d="M48.979 41.2645H33.6643L30.4951 35.7755L38.1525 22.5125L48.979 41.2645Z"
              fill="url(#paint0_linear_57148_16849)"
            />
            <path
              d="M12.0078 41.2622L22.8343 22.5102V22.5105L19.6663 27.9982H26.003L33.661 41.2619L12.008 41.262L12.0078 41.2622Z"
              fill="url(#paint1_linear_57148_16849)"
            />
            <path
              d="M30.4954 9.24701L38.1533 22.5112L34.9848 27.9992H19.6689L30.4954 9.24701Z"
              fill="url(#paint2_linear_57148_16849)"
            />
          </g>
          <defs>
            <linearGradient
              id="paint0_linear_57148_16849"
              x1="46.7615"
              y1="40.1945"
              x2="31.6764"
              y2="31.1295"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0.09" stopColor="#FFE921" />
              <stop offset="1" stopColor="#FEC700" />
            </linearGradient>
            <linearGradient
              id="paint1_linear_57148_16849"
              x1="33.561"
              y1="42.8629"
              x2="17.0826"
              y2="32.8945"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0.15" stopColor="#A9A8FF" />
              <stop offset="0.33" stopColor="#6D97FF" />
              <stop offset="0.48" stopColor="#3186FF" />
            </linearGradient>
            <linearGradient
              id="paint2_linear_57148_16849"
              x1="35.9743"
              y1="18.9078"
              x2="19.2776"
              y2="26.7012"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0.55" stopColor="#0EBC5F" />
              <stop offset="0.85" stopColor="#78C9FF" />
            </linearGradient>
          </defs>
        </svg>
      ),
      link: "/zoho-mail/",
    },
    {
      name: "Zepto",
      color: "text-blue-500",
      path: "M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4",
      icon: (
        <svg
          width="61"
          height="61"
          viewBox="0 0 61 61"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="30.1284"
            cy="30.1281"
            r="29.3138"
            fill="white"
            stroke="#E5E5E5"
            stroke-width="1.62854"
          />
          <path
            d="M30.3915 32.5598C29.2533 31.7734 29.238 30.0968 30.3617 29.2898L39.5557 22.6869C40.879 21.7368 42.7223 22.6806 42.7223 24.3098V37.2689C42.7223 38.8814 40.9122 39.8288 39.5855 38.9121L30.3915 32.5598Z"
            fill="url(#paint0_linear_57148_16868)"
          />
          <path
            d="M13.3887 26.2464C13.3887 22.1964 16.672 18.9131 20.722 18.9131H31.3887C33.2297 18.9131 34.722 20.4054 34.722 22.2464V38.5798C34.722 40.4208 33.2297 41.9131 31.3887 41.9131H16.722C14.881 41.9131 13.3887 40.4208 13.3887 38.5798V26.2464Z"
            fill="url(#paint1_radial_57148_16868)"
          />
          <mask
            id="mask0_57148_16868"
            style={{ maskType: "luminance" }}
            maskUnits="userSpaceOnUse"
            x="13"
            y="18"
            width="22"
            height="24"
          >
            <path
              d="M13.3887 26.2464C13.3887 22.1964 16.672 18.9131 20.722 18.9131H31.3887C33.2297 18.9131 34.722 20.4054 34.722 22.2464V38.5798C34.722 40.4208 33.2297 41.9131 31.3887 41.9131H16.722C14.881 41.9131 13.3887 40.4208 13.3887 38.5798V26.2464Z"
              fill="white"
            />
          </mask>
          <g mask="url(#mask0_57148_16868)">
            <g filter="url(#filter0_f_57148_16868)">
              <path
                d="M24.373 30.9461L42.7064 20.4131V41.0798L24.373 30.9461Z"
                fill="url(#paint2_linear_57148_16868)"
              />
            </g>
          </g>
          <path
            d="M18.389 39.2464C19.6777 39.2464 20.7223 38.2018 20.7223 36.9131C20.7223 35.6244 19.6777 34.5798 18.389 34.5798C17.1003 34.5798 16.0557 35.6244 16.0557 36.9131C16.0557 38.2018 17.1003 39.2464 18.389 39.2464Z"
            fill="white"
          />
          <defs>
            <filter
              id="filter0_f_57148_16868"
              x="19.7064"
              y="15.7464"
              width="27.6663"
              height="30"
              filterUnits="userSpaceOnUse"
              color-interpolation-filters="sRGB"
            >
              <feFlood flood-opacity="0" result="BackgroundImageFix" />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="BackgroundImageFix"
                result="shape"
              />
              <feGaussianBlur
                stdDeviation="2.33333"
                result="effect1_foregroundBlur_57148_16868"
              />
            </filter>
            <linearGradient
              id="paint0_linear_57148_16868"
              x1="33.5223"
              y1="31.8198"
              x2="49.9223"
              y2="31.8198"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#F6A100" />
              <stop offset="1" stopColor="#FFBE00" />
            </linearGradient>
            <radialGradient
              id="paint1_radial_57148_16868"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(38.7762 30.4131) rotate(180) scale(26.6208 22.642)"
            >
              <stop offset="0.15" stopColor="#FFE921" />
              <stop offset="1" stopColor="#FEC700" />
            </radialGradient>
            <linearGradient
              id="paint2_linear_57148_16868"
              x1="34.7587"
              y1="29.6331"
              x2="25.1387"
              y2="29.6114"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0.15" stopColor="#FFB5E8" />
              <stop offset="1" stopColor="#FFDBF5" stop-opacity="0" />
            </linearGradient>
          </defs>
        </svg>
      ),
      link: "/zoho-mail/",
    },
    {
      name: "Bigin",
      color: "text-emerald-600",
      path: "M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414",
      icon: (
        <div className="size-[61px] rounded-full border border-gray-300 flex justify-center items-center overflow-hidden">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="41"
            height="41"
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
              <g
                mask="url(#SVGrwDDMAfw)"
                transform="translate(2 2)scale(.4375)"
              >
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
        </div>
      ),
      link: "/zoho-bigin/",
    },
    {
      name: "Invoice",
      color: "text-blue-600",
      path: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5",
      icon: (
        <svg
          width="61"
          height="61"
          viewBox="0 0 61 61"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="30.1284"
            cy="30.1281"
            r="29.3138"
            fill="white"
            stroke="#E5E5E5"
            stroke-width="1.62854"
          />
          <mask
            id="mask0_57148_16874"
            style={{ maskType: "alpha" }}
            maskUnits="userSpaceOnUse"
            x="19"
            y="15"
            width="22"
            height="30"
          >
            <path
              d="M35.5651 44.9731H24.1101C22.6201 44.9731 21.8734 44.9731 21.2834 44.7398C20.8597 44.5721 20.4749 44.3194 20.1527 43.9972C19.8304 43.675 19.5777 43.2902 19.4101 42.8664C19.1768 42.2748 19.1768 41.5298 19.1768 40.0398V20.5731C19.1768 19.0831 19.1768 18.3364 19.4101 17.7464C19.5777 17.3227 19.8304 16.9379 20.1527 16.6157C20.4749 16.2935 20.8597 16.0407 21.2834 15.8731C21.8734 15.6398 22.6201 15.6398 24.1101 15.6398H30.5101L39.6434 24.7731C39.9184 25.0481 40.0568 25.1864 40.1634 25.3431C40.3175 25.5692 40.4236 25.8244 40.4751 26.0931C40.5084 26.2798 40.5084 26.4764 40.5084 26.8731C40.5034 35.0264 40.5001 35.1064 40.5001 40.0348C40.5001 41.5281 40.5001 42.2764 40.2668 42.8681C40.0989 43.2915 39.8461 43.676 39.5239 43.9979C39.2017 44.3199 38.817 44.5723 38.3934 44.7398C37.8018 44.9731 37.0568 44.9731 35.5651 44.9731Z"
              fill="#3186FF"
            />
          </mask>
          <g mask="url(#mask0_57148_16874)">
            <path
              d="M40.5001 44.9731H19.1768V15.6398H30.5101L40.5101 25.6398L40.5001 44.9731Z"
              fill="#3186FF"
            />
            <g filter="url(#filter0_f_57148_16874)">
              <path
                d="M21.0098 46.3064H38.6764V17.6398H21.0098V46.3064Z"
                fill="url(#paint0_linear_57148_16874)"
              />
            </g>
          </g>
          <path
            d="M39.6764 24.8064C39.2581 24.4914 38.7398 24.3064 38.1764 24.3064H32.6431C32.0773 24.3064 31.5347 24.0817 31.1346 23.6816C30.7345 23.2815 30.5098 22.7389 30.5098 22.1731V15.6398L39.6764 24.8064Z"
            fill="#76BBFF"
          />
          <path
            d="M34.1764 33.3065H25.5098C24.9575 33.3065 24.5098 33.7542 24.5098 34.3065C24.5098 34.8587 24.9575 35.3065 25.5098 35.3065H34.1764C34.7287 35.3065 35.1764 34.8587 35.1764 34.3065C35.1764 33.7542 34.7287 33.3065 34.1764 33.3065Z"
            fill="white"
          />
          <path
            d="M31.5098 38.1398H25.5098C24.9575 38.1398 24.5098 38.5875 24.5098 39.1398C24.5098 39.6921 24.9575 40.1398 25.5098 40.1398H31.5098C32.0621 40.1398 32.5098 39.6921 32.5098 39.1398C32.5098 38.5875 32.0621 38.1398 31.5098 38.1398Z"
            fill="white"
          />
          <defs>
            <filter
              id="filter0_f_57148_16874"
              x="19.0098"
              y="15.6398"
              width="21.667"
              height="32.6667"
              filterUnits="userSpaceOnUse"
              color-interpolation-filters="sRGB"
            >
              <feFlood flood-opacity="0" result="BackgroundImageFix" />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="BackgroundImageFix"
                result="shape"
              />
              <feGaussianBlur
                stdDeviation="1"
                result="effect1_foregroundBlur_57148_16874"
              />
            </filter>
            <linearGradient
              id="paint0_linear_57148_16874"
              x1="29.8431"
              y1="24.1864"
              x2="22.9448"
              y2="42.8631"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0.33" stop-color="#3186FF" />
              <stop offset="1" stop-color="#A9A8FF" />
            </linearGradient>
          </defs>
        </svg>
      ),
      link: "/zoho-invoice/",
    },
  ];

  return (
    <section className="relative w-full   flex items-center overflow-hidden px-6 py-8 md:px-16 lg:px-24 lg:py-16 ">
      <div className="absolute inset-0">
        <div className="h-full w-full relative">
          <Image
            src="/revamp/google/bg.webp"
            alt="Zoho Partners Background"
            layout="fill"
            objectFit="cover"
            className="object-cover  select-none pointer-events-none"
          />
        </div>
      </div>

      <div className="container mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Side: Content Column */}
        <div className="lg:col-span-6 flex flex-col items-start space-y-6">
          <span className="g-partner-hero px-4 py-1.5 rounded-full text-xs font-bold text-gray-700  border-white/80 tracking-wide shadow-sm">
            Partners
          </span>

          <h1 className="text-4xl md:text-[48px] font-bold leading-[1.15] text-gray-900 tracking-tight ">
            Google Partner in Nepal for Productivity & Collaboration
          </h1>

          <p className="text-gray-600 text-sm md:text-base leading-relaxed max-w-xl font-normal">
            Enhance the way your team works with Google Workspace, Cloud, and
            productivity tools. Nest Nepal provides complete deployment,
            migration, and support according to your business needs.
          </p>

          {/* Action Buttons */}
          <Modal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} />
          <div className="flex flex-wrap gap-4 pt-2 w-full sm:w-auto">
            <a href="https://wa.me/+9779815111199">
              <button className="bg-[#0061FF] hover:bg-blue-700 text-white font-semibold px-7 py-3 rounded-lg transition  text-center w-full sm:w-auto text-sm">
                Talk to an Expert
              </button>
            </a>
            <button
              onClick={() => setIsModalOpen(true)}
              aria-label="Get a quotation"
              className="bg-white/40 hover:bg-white/60 active:bg-white/80 text-gray-800 font-semibold px-7 py-3.5 rounded-lg border border-gray-300 transition text-center w-full sm:w-auto text-sm"
            >
              Get a quotation
            </button>
            {/* <a href="#all-products">
              <button className="bg-white/40 hover:bg-white/60 active:bg-white/80 text-gray-800 font-semibold px-7 py-3.5 rounded-lg border border-gray-300 transition text-center w-full sm:w-auto text-sm flex items-center justify-center gap-2">
                View Plans
                <svg
                  className="w-3.5 h-3.5 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </button>
            </a> */}
          </div>

          {/* Bottom Products Row */}
          <div className="pt-6 space-y-3 w-full">
            <p className=" uppercase font-bold tracking-wider text-gray-700">
              All of our Google Products
            </p>
            <div className="flex items-center">
              {productIcons.map((icon, idx) => (
                <Link href={icon.link} key={idx} passHref>
                  <div
                    style={{
                      transform:
                        idx !== 0 ? `translateX(-${idx * 20}px)` : undefined,
                    }}
                    className="w-9 h-9 md:size-16 overflow-hidden rounded-full bg-white  flex items-center justify-center hover:scale-110 transition cursor-pointer"
                  >
                    {icon.icon}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Dashboard Mockup Column */}
        <div className="lg:col-span-6 relative w-full  flex  h-[400px] md:h-[480px]">
          <Image
            src="/revamp/google/hero.png"
            alt="Google Dashboard Mockup"
            height={1800}
            width={1800}
            className="object-contain select-none pointer-events-none"
          />
        </div>
      </div>
    </section>
  );
}
