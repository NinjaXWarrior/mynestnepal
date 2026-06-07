"use client"
import { useEffect, useRef } from "react";

const products = [
  {
    name: "Word",
    svg: (
      <svg xmlns="http://www.w3.org/2000/svg" width="51" height="52" viewBox="0 0 51 52" fill="none">
        <g clip-path="url(#clip0_56878_18288)">
          <mask id="mask0_56878_18288" style={{ maskType: "luminance" }} maskUnits="userSpaceOnUse" x="0" y="0" width="51" height="52">
            <path d="M50.5765 6.33678L6.42016 0L0 44.7373L44.1563 51.0741L50.5765 6.33678Z" fill="white" />
          </mask>
          <g mask="url(#mask0_56878_18288)">
            <mask id="mask1_56878_18288" style={{maskType:"luminance"}} maskUnits="userSpaceOnUse" x="5" y="3" width="40" height="48">
              <path d="M30.0707 5.29682C30.2184 4.26733 31.1619 3.55097 32.178 3.69679L43.2171 5.28099C44.2332 5.42681 44.9372 6.37959 44.7894 7.40908L38.9043 48.4183C38.7565 49.4478 37.813 50.1641 36.7969 50.0183L7.35938 45.7938C6.34328 45.648 5.6393 44.6952 5.78704 43.6657L8.4621 25.0252C8.60984 23.9957 9.55336 23.2793 10.5695 23.4251L17.9289 24.4813L19.2664 15.161C19.4142 14.1315 20.3577 13.4152 21.3738 13.561L28.7331 14.6171L30.0707 5.29682Z" fill="white" />
            </mask>
            <g mask="url(#mask1_56878_18288)">
              <path d="M45.0569 5.54495L38.6367 50.2823L23.918 48.17L30.3381 3.43269L45.0569 5.54495Z" fill="url(#paint0_linear_56878_18288)" />
              <g filter="url(#filter0_f_56878_18288)">
                <path d="M33.9574 17.4599L29.4098 49.1488L14.691 47.0366L19.5061 13.4836L32.385 15.3318C33.4011 15.4776 34.1051 16.4304 33.9574 17.4599Z" fill="black" fill-opacity="0.2" />
              </g>
              <g filter="url(#filter1_f_56878_18288)">
                <path d="M33.8519 18.2051L29.3043 49.8941L14.5855 47.7818L19.4006 14.2288L32.2796 16.077C33.2957 16.2229 33.9996 17.1757 33.8519 18.2051Z" fill="black" fill-opacity="0.18" />
              </g>
              <path d="M33.9847 17.2731L29.4371 48.962L14.7183 46.8498L19.5334 13.2968L32.4124 15.145C33.4285 15.2908 34.1324 16.2436 33.9847 17.2731Z" fill="url(#paint1_linear_56878_18288)" />
              <path d="M8.73071 23.1611L5.52063 45.5298L20.2394 47.642L23.182 27.1374C23.3297 26.108 22.6257 25.1552 21.6096 25.0093L8.73071 23.1611Z" fill="url(#paint2_linear_56878_18288)" />
            </g>
          </g>
        </g>
        <defs>
          <filter id="filter0_f_56878_18288" x="14.2216" y="13.014" width="20.2248" height="36.6044" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feFlood flood-opacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="0.234783" result="effect1_foregroundBlur_56878_18288" />
          </filter>
          <filter id="filter1_f_56878_18288" x="9.89004" y="9.53315" width="28.6769" height="45.0566" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feFlood flood-opacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="2.34783" result="effect1_foregroundBlur_56878_18288" />
          </filter>
          <linearGradient id="paint0_linear_56878_18288" x1="27.885" y1="3.08065" x2="41.7601" y2="47.4095" gradientUnits="userSpaceOnUse">
            <stop stop-color="#E6AD10" />
            <stop offset="1" stop-color="#C87E0E" />
          </linearGradient>
          <linearGradient id="paint1_linear_56878_18288" x1="19.5322" y1="13.2966" x2="31.6179" y2="47.5844" gradientUnits="userSpaceOnUse">
            <stop stop-color="#F6D751" />
            <stop offset="1" stop-color="#E6AD10" />
          </linearGradient>
          <linearGradient id="paint2_linear_56878_18288" x1="8.72951" y1="23.1609" x2="14.8559" y2="46.0572" gradientUnits="userSpaceOnUse">
            <stop stop-color="#F9E589" />
            <stop offset="1" stop-color="#F6D751" />
          </linearGradient>
          <clipPath id="clip0_56878_18288">
            <rect width="44.6087" height="45.1957" fill="white" transform="translate(6.42016) rotate(8.16664)" />
          </clipPath>
        </defs>
      </svg>
    ),
  },
  {
    name: "Excel",
    svg: (
        <svg xmlns="http://www.w3.org/2000/svg" width="51" height="52" viewBox="0 0 51 52" fill="none">
        <g clip-path="url(#clip0_56878_18288)">
          <mask id="mask0_56878_18288" style={{ maskType: "luminance" }} maskUnits="userSpaceOnUse" x="0" y="0" width="51" height="52">
            <path d="M50.5765 6.33678L6.42016 0L0 44.7373L44.1563 51.0741L50.5765 6.33678Z" fill="white" />
          </mask>
          <g mask="url(#mask0_56878_18288)">
            <mask id="mask1_56878_18288" style={{maskType:"luminance"}} maskUnits="userSpaceOnUse" x="5" y="3" width="40" height="48">
              <path d="M30.0707 5.29682C30.2184 4.26733 31.1619 3.55097 32.178 3.69679L43.2171 5.28099C44.2332 5.42681 44.9372 6.37959 44.7894 7.40908L38.9043 48.4183C38.7565 49.4478 37.813 50.1641 36.7969 50.0183L7.35938 45.7938C6.34328 45.648 5.6393 44.6952 5.78704 43.6657L8.4621 25.0252C8.60984 23.9957 9.55336 23.2793 10.5695 23.4251L17.9289 24.4813L19.2664 15.161C19.4142 14.1315 20.3577 13.4152 21.3738 13.561L28.7331 14.6171L30.0707 5.29682Z" fill="white" />
            </mask>
            <g mask="url(#mask1_56878_18288)">
              <path d="M45.0569 5.54495L38.6367 50.2823L23.918 48.17L30.3381 3.43269L45.0569 5.54495Z" fill="url(#paint0_linear_56878_18288)" />
              <g filter="url(#filter0_f_56878_18288)">
                <path d="M33.9574 17.4599L29.4098 49.1488L14.691 47.0366L19.5061 13.4836L32.385 15.3318C33.4011 15.4776 34.1051 16.4304 33.9574 17.4599Z" fill="black" fill-opacity="0.2" />
              </g>
              <g filter="url(#filter1_f_56878_18288)">
                <path d="M33.8519 18.2051L29.3043 49.8941L14.5855 47.7818L19.4006 14.2288L32.2796 16.077C33.2957 16.2229 33.9996 17.1757 33.8519 18.2051Z" fill="black" fill-opacity="0.18" />
              </g>
              <path d="M33.9847 17.2731L29.4371 48.962L14.7183 46.8498L19.5334 13.2968L32.4124 15.145C33.4285 15.2908 34.1324 16.2436 33.9847 17.2731Z" fill="url(#paint1_linear_56878_18288)" />
              <path d="M8.73071 23.1611L5.52063 45.5298L20.2394 47.642L23.182 27.1374C23.3297 26.108 22.6257 25.1552 21.6096 25.0093L8.73071 23.1611Z" fill="url(#paint2_linear_56878_18288)" />
            </g>
          </g>
        </g>
        <defs>
          <filter id="filter0_f_56878_18288" x="14.2216" y="13.014" width="20.2248" height="36.6044" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feFlood flood-opacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="0.234783" result="effect1_foregroundBlur_56878_18288" />
          </filter>
          <filter id="filter1_f_56878_18288" x="9.89004" y="9.53315" width="28.6769" height="45.0566" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feFlood flood-opacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="2.34783" result="effect1_foregroundBlur_56878_18288" />
          </filter>
          <linearGradient id="paint0_linear_56878_18288" x1="27.885" y1="3.08065" x2="41.7601" y2="47.4095" gradientUnits="userSpaceOnUse">
            <stop stop-color="#E6AD10" />
            <stop offset="1" stop-color="#C87E0E" />
          </linearGradient>
          <linearGradient id="paint1_linear_56878_18288" x1="19.5322" y1="13.2966" x2="31.6179" y2="47.5844" gradientUnits="userSpaceOnUse">
            <stop stop-color="#F6D751" />
            <stop offset="1" stop-color="#E6AD10" />
          </linearGradient>
          <linearGradient id="paint2_linear_56878_18288" x1="8.72951" y1="23.1609" x2="14.8559" y2="46.0572" gradientUnits="userSpaceOnUse">
            <stop stop-color="#F9E589" />
            <stop offset="1" stop-color="#F6D751" />
          </linearGradient>
          <clipPath id="clip0_56878_18288">
            <rect width="44.6087" height="45.1957" fill="white" transform="translate(6.42016) rotate(8.16664)" />
          </clipPath>
        </defs>
      </svg>
    ),
  },
  {
    name: "PowerPoint",
    svg: (
       <svg xmlns="http://www.w3.org/2000/svg" width="51" height="52" viewBox="0 0 51 52" fill="none">
        <g clip-path="url(#clip0_56878_18288)">
          <mask id="mask0_56878_18288" style={{ maskType: "luminance" }} maskUnits="userSpaceOnUse" x="0" y="0" width="51" height="52">
            <path d="M50.5765 6.33678L6.42016 0L0 44.7373L44.1563 51.0741L50.5765 6.33678Z" fill="white" />
          </mask>
          <g mask="url(#mask0_56878_18288)">
            <mask id="mask1_56878_18288" style={{maskType:"luminance"}} maskUnits="userSpaceOnUse" x="5" y="3" width="40" height="48">
              <path d="M30.0707 5.29682C30.2184 4.26733 31.1619 3.55097 32.178 3.69679L43.2171 5.28099C44.2332 5.42681 44.9372 6.37959 44.7894 7.40908L38.9043 48.4183C38.7565 49.4478 37.813 50.1641 36.7969 50.0183L7.35938 45.7938C6.34328 45.648 5.6393 44.6952 5.78704 43.6657L8.4621 25.0252C8.60984 23.9957 9.55336 23.2793 10.5695 23.4251L17.9289 24.4813L19.2664 15.161C19.4142 14.1315 20.3577 13.4152 21.3738 13.561L28.7331 14.6171L30.0707 5.29682Z" fill="white" />
            </mask>
            <g mask="url(#mask1_56878_18288)">
              <path d="M45.0569 5.54495L38.6367 50.2823L23.918 48.17L30.3381 3.43269L45.0569 5.54495Z" fill="url(#paint0_linear_56878_18288)" />
              <g filter="url(#filter0_f_56878_18288)">
                <path d="M33.9574 17.4599L29.4098 49.1488L14.691 47.0366L19.5061 13.4836L32.385 15.3318C33.4011 15.4776 34.1051 16.4304 33.9574 17.4599Z" fill="black" fill-opacity="0.2" />
              </g>
              <g filter="url(#filter1_f_56878_18288)">
                <path d="M33.8519 18.2051L29.3043 49.8941L14.5855 47.7818L19.4006 14.2288L32.2796 16.077C33.2957 16.2229 33.9996 17.1757 33.8519 18.2051Z" fill="black" fill-opacity="0.18" />
              </g>
              <path d="M33.9847 17.2731L29.4371 48.962L14.7183 46.8498L19.5334 13.2968L32.4124 15.145C33.4285 15.2908 34.1324 16.2436 33.9847 17.2731Z" fill="url(#paint1_linear_56878_18288)" />
              <path d="M8.73071 23.1611L5.52063 45.5298L20.2394 47.642L23.182 27.1374C23.3297 26.108 22.6257 25.1552 21.6096 25.0093L8.73071 23.1611Z" fill="url(#paint2_linear_56878_18288)" />
            </g>
          </g>
        </g>
        <defs>
          <filter id="filter0_f_56878_18288" x="14.2216" y="13.014" width="20.2248" height="36.6044" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feFlood flood-opacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="0.234783" result="effect1_foregroundBlur_56878_18288" />
          </filter>
          <filter id="filter1_f_56878_18288" x="9.89004" y="9.53315" width="28.6769" height="45.0566" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feFlood flood-opacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="2.34783" result="effect1_foregroundBlur_56878_18288" />
          </filter>
          <linearGradient id="paint0_linear_56878_18288" x1="27.885" y1="3.08065" x2="41.7601" y2="47.4095" gradientUnits="userSpaceOnUse">
            <stop stop-color="#E6AD10" />
            <stop offset="1" stop-color="#C87E0E" />
          </linearGradient>
          <linearGradient id="paint1_linear_56878_18288" x1="19.5322" y1="13.2966" x2="31.6179" y2="47.5844" gradientUnits="userSpaceOnUse">
            <stop stop-color="#F6D751" />
            <stop offset="1" stop-color="#E6AD10" />
          </linearGradient>
          <linearGradient id="paint2_linear_56878_18288" x1="8.72951" y1="23.1609" x2="14.8559" y2="46.0572" gradientUnits="userSpaceOnUse">
            <stop stop-color="#F9E589" />
            <stop offset="1" stop-color="#F6D751" />
          </linearGradient>
          <clipPath id="clip0_56878_18288">
            <rect width="44.6087" height="45.1957" fill="white" transform="translate(6.42016) rotate(8.16664)" />
          </clipPath>
        </defs>
      </svg>
    ),
  },
  {
    name: "Teams",
    svg: (
        <svg xmlns="http://www.w3.org/2000/svg" width="51" height="52" viewBox="0 0 51 52" fill="none">
        <g clip-path="url(#clip0_56878_18288)">
          <mask id="mask0_56878_18288" style={{ maskType: "luminance" }} maskUnits="userSpaceOnUse" x="0" y="0" width="51" height="52">
            <path d="M50.5765 6.33678L6.42016 0L0 44.7373L44.1563 51.0741L50.5765 6.33678Z" fill="white" />
          </mask>
          <g mask="url(#mask0_56878_18288)">
            <mask id="mask1_56878_18288" style={{maskType:"luminance"}} maskUnits="userSpaceOnUse" x="5" y="3" width="40" height="48">
              <path d="M30.0707 5.29682C30.2184 4.26733 31.1619 3.55097 32.178 3.69679L43.2171 5.28099C44.2332 5.42681 44.9372 6.37959 44.7894 7.40908L38.9043 48.4183C38.7565 49.4478 37.813 50.1641 36.7969 50.0183L7.35938 45.7938C6.34328 45.648 5.6393 44.6952 5.78704 43.6657L8.4621 25.0252C8.60984 23.9957 9.55336 23.2793 10.5695 23.4251L17.9289 24.4813L19.2664 15.161C19.4142 14.1315 20.3577 13.4152 21.3738 13.561L28.7331 14.6171L30.0707 5.29682Z" fill="white" />
            </mask>
            <g mask="url(#mask1_56878_18288)">
              <path d="M45.0569 5.54495L38.6367 50.2823L23.918 48.17L30.3381 3.43269L45.0569 5.54495Z" fill="url(#paint0_linear_56878_18288)" />
              <g filter="url(#filter0_f_56878_18288)">
                <path d="M33.9574 17.4599L29.4098 49.1488L14.691 47.0366L19.5061 13.4836L32.385 15.3318C33.4011 15.4776 34.1051 16.4304 33.9574 17.4599Z" fill="black" fill-opacity="0.2" />
              </g>
              <g filter="url(#filter1_f_56878_18288)">
                <path d="M33.8519 18.2051L29.3043 49.8941L14.5855 47.7818L19.4006 14.2288L32.2796 16.077C33.2957 16.2229 33.9996 17.1757 33.8519 18.2051Z" fill="black" fill-opacity="0.18" />
              </g>
              <path d="M33.9847 17.2731L29.4371 48.962L14.7183 46.8498L19.5334 13.2968L32.4124 15.145C33.4285 15.2908 34.1324 16.2436 33.9847 17.2731Z" fill="url(#paint1_linear_56878_18288)" />
              <path d="M8.73071 23.1611L5.52063 45.5298L20.2394 47.642L23.182 27.1374C23.3297 26.108 22.6257 25.1552 21.6096 25.0093L8.73071 23.1611Z" fill="url(#paint2_linear_56878_18288)" />
            </g>
          </g>
        </g>
        <defs>
          <filter id="filter0_f_56878_18288" x="14.2216" y="13.014" width="20.2248" height="36.6044" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feFlood flood-opacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="0.234783" result="effect1_foregroundBlur_56878_18288" />
          </filter>
          <filter id="filter1_f_56878_18288" x="9.89004" y="9.53315" width="28.6769" height="45.0566" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feFlood flood-opacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="2.34783" result="effect1_foregroundBlur_56878_18288" />
          </filter>
          <linearGradient id="paint0_linear_56878_18288" x1="27.885" y1="3.08065" x2="41.7601" y2="47.4095" gradientUnits="userSpaceOnUse">
            <stop stop-color="#E6AD10" />
            <stop offset="1" stop-color="#C87E0E" />
          </linearGradient>
          <linearGradient id="paint1_linear_56878_18288" x1="19.5322" y1="13.2966" x2="31.6179" y2="47.5844" gradientUnits="userSpaceOnUse">
            <stop stop-color="#F6D751" />
            <stop offset="1" stop-color="#E6AD10" />
          </linearGradient>
          <linearGradient id="paint2_linear_56878_18288" x1="8.72951" y1="23.1609" x2="14.8559" y2="46.0572" gradientUnits="userSpaceOnUse">
            <stop stop-color="#F9E589" />
            <stop offset="1" stop-color="#F6D751" />
          </linearGradient>
          <clipPath id="clip0_56878_18288">
            <rect width="44.6087" height="45.1957" fill="white" transform="translate(6.42016) rotate(8.16664)" />
          </clipPath>
        </defs>
      </svg>
    ),
  },
  {
    name: "Outlook",
    svg: (
       <svg xmlns="http://www.w3.org/2000/svg" width="51" height="52" viewBox="0 0 51 52" fill="none">
        <g clip-path="url(#clip0_56878_18288)">
          <mask id="mask0_56878_18288" style={{ maskType: "luminance" }} maskUnits="userSpaceOnUse" x="0" y="0" width="51" height="52">
            <path d="M50.5765 6.33678L6.42016 0L0 44.7373L44.1563 51.0741L50.5765 6.33678Z" fill="white" />
          </mask>
          <g mask="url(#mask0_56878_18288)">
            <mask id="mask1_56878_18288" style={{maskType:"luminance"}} maskUnits="userSpaceOnUse" x="5" y="3" width="40" height="48">
              <path d="M30.0707 5.29682C30.2184 4.26733 31.1619 3.55097 32.178 3.69679L43.2171 5.28099C44.2332 5.42681 44.9372 6.37959 44.7894 7.40908L38.9043 48.4183C38.7565 49.4478 37.813 50.1641 36.7969 50.0183L7.35938 45.7938C6.34328 45.648 5.6393 44.6952 5.78704 43.6657L8.4621 25.0252C8.60984 23.9957 9.55336 23.2793 10.5695 23.4251L17.9289 24.4813L19.2664 15.161C19.4142 14.1315 20.3577 13.4152 21.3738 13.561L28.7331 14.6171L30.0707 5.29682Z" fill="white" />
            </mask>
            <g mask="url(#mask1_56878_18288)">
              <path d="M45.0569 5.54495L38.6367 50.2823L23.918 48.17L30.3381 3.43269L45.0569 5.54495Z" fill="url(#paint0_linear_56878_18288)" />
              <g filter="url(#filter0_f_56878_18288)">
                <path d="M33.9574 17.4599L29.4098 49.1488L14.691 47.0366L19.5061 13.4836L32.385 15.3318C33.4011 15.4776 34.1051 16.4304 33.9574 17.4599Z" fill="black" fill-opacity="0.2" />
              </g>
              <g filter="url(#filter1_f_56878_18288)">
                <path d="M33.8519 18.2051L29.3043 49.8941L14.5855 47.7818L19.4006 14.2288L32.2796 16.077C33.2957 16.2229 33.9996 17.1757 33.8519 18.2051Z" fill="black" fill-opacity="0.18" />
              </g>
              <path d="M33.9847 17.2731L29.4371 48.962L14.7183 46.8498L19.5334 13.2968L32.4124 15.145C33.4285 15.2908 34.1324 16.2436 33.9847 17.2731Z" fill="url(#paint1_linear_56878_18288)" />
              <path d="M8.73071 23.1611L5.52063 45.5298L20.2394 47.642L23.182 27.1374C23.3297 26.108 22.6257 25.1552 21.6096 25.0093L8.73071 23.1611Z" fill="url(#paint2_linear_56878_18288)" />
            </g>
          </g>
        </g>
        <defs>
          <filter id="filter0_f_56878_18288" x="14.2216" y="13.014" width="20.2248" height="36.6044" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feFlood flood-opacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="0.234783" result="effect1_foregroundBlur_56878_18288" />
          </filter>
          <filter id="filter1_f_56878_18288" x="9.89004" y="9.53315" width="28.6769" height="45.0566" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feFlood flood-opacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="2.34783" result="effect1_foregroundBlur_56878_18288" />
          </filter>
          <linearGradient id="paint0_linear_56878_18288" x1="27.885" y1="3.08065" x2="41.7601" y2="47.4095" gradientUnits="userSpaceOnUse">
            <stop stop-color="#E6AD10" />
            <stop offset="1" stop-color="#C87E0E" />
          </linearGradient>
          <linearGradient id="paint1_linear_56878_18288" x1="19.5322" y1="13.2966" x2="31.6179" y2="47.5844" gradientUnits="userSpaceOnUse">
            <stop stop-color="#F6D751" />
            <stop offset="1" stop-color="#E6AD10" />
          </linearGradient>
          <linearGradient id="paint2_linear_56878_18288" x1="8.72951" y1="23.1609" x2="14.8559" y2="46.0572" gradientUnits="userSpaceOnUse">
            <stop stop-color="#F9E589" />
            <stop offset="1" stop-color="#F6D751" />
          </linearGradient>
          <clipPath id="clip0_56878_18288">
            <rect width="44.6087" height="45.1957" fill="white" transform="translate(6.42016) rotate(8.16664)" />
          </clipPath>
        </defs>
      </svg>
    ),
  },
  {
    name: "Azure",
    svg: (
      <svg xmlns="http://www.w3.org/2000/svg" width="51" height="52" viewBox="0 0 51 52" fill="none">
        <g clip-path="url(#clip0_56878_18288)">
          <mask id="mask0_56878_18288" style={{ maskType: "luminance" }} maskUnits="userSpaceOnUse" x="0" y="0" width="51" height="52">
            <path d="M50.5765 6.33678L6.42016 0L0 44.7373L44.1563 51.0741L50.5765 6.33678Z" fill="white" />
          </mask>
          <g mask="url(#mask0_56878_18288)">
            <mask id="mask1_56878_18288" style={{maskType:"luminance"}} maskUnits="userSpaceOnUse" x="5" y="3" width="40" height="48">
              <path d="M30.0707 5.29682C30.2184 4.26733 31.1619 3.55097 32.178 3.69679L43.2171 5.28099C44.2332 5.42681 44.9372 6.37959 44.7894 7.40908L38.9043 48.4183C38.7565 49.4478 37.813 50.1641 36.7969 50.0183L7.35938 45.7938C6.34328 45.648 5.6393 44.6952 5.78704 43.6657L8.4621 25.0252C8.60984 23.9957 9.55336 23.2793 10.5695 23.4251L17.9289 24.4813L19.2664 15.161C19.4142 14.1315 20.3577 13.4152 21.3738 13.561L28.7331 14.6171L30.0707 5.29682Z" fill="white" />
            </mask>
            <g mask="url(#mask1_56878_18288)">
              <path d="M45.0569 5.54495L38.6367 50.2823L23.918 48.17L30.3381 3.43269L45.0569 5.54495Z" fill="url(#paint0_linear_56878_18288)" />
              <g filter="url(#filter0_f_56878_18288)">
                <path d="M33.9574 17.4599L29.4098 49.1488L14.691 47.0366L19.5061 13.4836L32.385 15.3318C33.4011 15.4776 34.1051 16.4304 33.9574 17.4599Z" fill="black" fill-opacity="0.2" />
              </g>
              <g filter="url(#filter1_f_56878_18288)">
                <path d="M33.8519 18.2051L29.3043 49.8941L14.5855 47.7818L19.4006 14.2288L32.2796 16.077C33.2957 16.2229 33.9996 17.1757 33.8519 18.2051Z" fill="black" fill-opacity="0.18" />
              </g>
              <path d="M33.9847 17.2731L29.4371 48.962L14.7183 46.8498L19.5334 13.2968L32.4124 15.145C33.4285 15.2908 34.1324 16.2436 33.9847 17.2731Z" fill="url(#paint1_linear_56878_18288)" />
              <path d="M8.73071 23.1611L5.52063 45.5298L20.2394 47.642L23.182 27.1374C23.3297 26.108 22.6257 25.1552 21.6096 25.0093L8.73071 23.1611Z" fill="url(#paint2_linear_56878_18288)" />
            </g>
          </g>
        </g>
        <defs>
          <filter id="filter0_f_56878_18288" x="14.2216" y="13.014" width="20.2248" height="36.6044" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feFlood flood-opacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="0.234783" result="effect1_foregroundBlur_56878_18288" />
          </filter>
          <filter id="filter1_f_56878_18288" x="9.89004" y="9.53315" width="28.6769" height="45.0566" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feFlood flood-opacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="2.34783" result="effect1_foregroundBlur_56878_18288" />
          </filter>
          <linearGradient id="paint0_linear_56878_18288" x1="27.885" y1="3.08065" x2="41.7601" y2="47.4095" gradientUnits="userSpaceOnUse">
            <stop stop-color="#E6AD10" />
            <stop offset="1" stop-color="#C87E0E" />
          </linearGradient>
          <linearGradient id="paint1_linear_56878_18288" x1="19.5322" y1="13.2966" x2="31.6179" y2="47.5844" gradientUnits="userSpaceOnUse">
            <stop stop-color="#F6D751" />
            <stop offset="1" stop-color="#E6AD10" />
          </linearGradient>
          <linearGradient id="paint2_linear_56878_18288" x1="8.72951" y1="23.1609" x2="14.8559" y2="46.0572" gradientUnits="userSpaceOnUse">
            <stop stop-color="#F9E589" />
            <stop offset="1" stop-color="#F6D751" />
          </linearGradient>
          <clipPath id="clip0_56878_18288">
            <rect width="44.6087" height="45.1957" fill="white" transform="translate(6.42016) rotate(8.16664)" />
          </clipPath>
        </defs>
      </svg>
    ),
  },
  {
    name: "OneDrive",
    svg: (
      <svg xmlns="http://www.w3.org/2000/svg" width="51" height="52" viewBox="0 0 51 52" fill="none">
        <g clip-path="url(#clip0_56878_18288)">
          <mask id="mask0_56878_18288" style={{ maskType: "luminance" }} maskUnits="userSpaceOnUse" x="0" y="0" width="51" height="52">
            <path d="M50.5765 6.33678L6.42016 0L0 44.7373L44.1563 51.0741L50.5765 6.33678Z" fill="white" />
          </mask>
          <g mask="url(#mask0_56878_18288)">
            <mask id="mask1_56878_18288" style={{maskType:"luminance"}} maskUnits="userSpaceOnUse" x="5" y="3" width="40" height="48">
              <path d="M30.0707 5.29682C30.2184 4.26733 31.1619 3.55097 32.178 3.69679L43.2171 5.28099C44.2332 5.42681 44.9372 6.37959 44.7894 7.40908L38.9043 48.4183C38.7565 49.4478 37.813 50.1641 36.7969 50.0183L7.35938 45.7938C6.34328 45.648 5.6393 44.6952 5.78704 43.6657L8.4621 25.0252C8.60984 23.9957 9.55336 23.2793 10.5695 23.4251L17.9289 24.4813L19.2664 15.161C19.4142 14.1315 20.3577 13.4152 21.3738 13.561L28.7331 14.6171L30.0707 5.29682Z" fill="white" />
            </mask>
            <g mask="url(#mask1_56878_18288)">
              <path d="M45.0569 5.54495L38.6367 50.2823L23.918 48.17L30.3381 3.43269L45.0569 5.54495Z" fill="url(#paint0_linear_56878_18288)" />
              <g filter="url(#filter0_f_56878_18288)">
                <path d="M33.9574 17.4599L29.4098 49.1488L14.691 47.0366L19.5061 13.4836L32.385 15.3318C33.4011 15.4776 34.1051 16.4304 33.9574 17.4599Z" fill="black" fill-opacity="0.2" />
              </g>
              <g filter="url(#filter1_f_56878_18288)">
                <path d="M33.8519 18.2051L29.3043 49.8941L14.5855 47.7818L19.4006 14.2288L32.2796 16.077C33.2957 16.2229 33.9996 17.1757 33.8519 18.2051Z" fill="black" fill-opacity="0.18" />
              </g>
              <path d="M33.9847 17.2731L29.4371 48.962L14.7183 46.8498L19.5334 13.2968L32.4124 15.145C33.4285 15.2908 34.1324 16.2436 33.9847 17.2731Z" fill="url(#paint1_linear_56878_18288)" />
              <path d="M8.73071 23.1611L5.52063 45.5298L20.2394 47.642L23.182 27.1374C23.3297 26.108 22.6257 25.1552 21.6096 25.0093L8.73071 23.1611Z" fill="url(#paint2_linear_56878_18288)" />
            </g>
          </g>
        </g>
        <defs>
          <filter id="filter0_f_56878_18288" x="14.2216" y="13.014" width="20.2248" height="36.6044" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feFlood flood-opacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="0.234783" result="effect1_foregroundBlur_56878_18288" />
          </filter>
          <filter id="filter1_f_56878_18288" x="9.89004" y="9.53315" width="28.6769" height="45.0566" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feFlood flood-opacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="2.34783" result="effect1_foregroundBlur_56878_18288" />
          </filter>
          <linearGradient id="paint0_linear_56878_18288" x1="27.885" y1="3.08065" x2="41.7601" y2="47.4095" gradientUnits="userSpaceOnUse">
            <stop stop-color="#E6AD10" />
            <stop offset="1" stop-color="#C87E0E" />
          </linearGradient>
          <linearGradient id="paint1_linear_56878_18288" x1="19.5322" y1="13.2966" x2="31.6179" y2="47.5844" gradientUnits="userSpaceOnUse">
            <stop stop-color="#F6D751" />
            <stop offset="1" stop-color="#E6AD10" />
          </linearGradient>
          <linearGradient id="paint2_linear_56878_18288" x1="8.72951" y1="23.1609" x2="14.8559" y2="46.0572" gradientUnits="userSpaceOnUse">
            <stop stop-color="#F9E589" />
            <stop offset="1" stop-color="#F6D751" />
          </linearGradient>
          <clipPath id="clip0_56878_18288">
            <rect width="44.6087" height="45.1957" fill="white" transform="translate(6.42016) rotate(8.16664)" />
          </clipPath>
        </defs>
      </svg>
    ),
  },
  {
    name: "Edge",
    svg: (
     <svg xmlns="http://www.w3.org/2000/svg" width="51" height="52" viewBox="0 0 51 52" fill="none">
        <g clip-path="url(#clip0_56878_18288)">
          <mask id="mask0_56878_18288" style={{ maskType: "luminance" }} maskUnits="userSpaceOnUse" x="0" y="0" width="51" height="52">
            <path d="M50.5765 6.33678L6.42016 0L0 44.7373L44.1563 51.0741L50.5765 6.33678Z" fill="white" />
          </mask>
          <g mask="url(#mask0_56878_18288)">
            <mask id="mask1_56878_18288" style={{maskType:"luminance"}} maskUnits="userSpaceOnUse" x="5" y="3" width="40" height="48">
              <path d="M30.0707 5.29682C30.2184 4.26733 31.1619 3.55097 32.178 3.69679L43.2171 5.28099C44.2332 5.42681 44.9372 6.37959 44.7894 7.40908L38.9043 48.4183C38.7565 49.4478 37.813 50.1641 36.7969 50.0183L7.35938 45.7938C6.34328 45.648 5.6393 44.6952 5.78704 43.6657L8.4621 25.0252C8.60984 23.9957 9.55336 23.2793 10.5695 23.4251L17.9289 24.4813L19.2664 15.161C19.4142 14.1315 20.3577 13.4152 21.3738 13.561L28.7331 14.6171L30.0707 5.29682Z" fill="white" />
            </mask>
            <g mask="url(#mask1_56878_18288)">
              <path d="M45.0569 5.54495L38.6367 50.2823L23.918 48.17L30.3381 3.43269L45.0569 5.54495Z" fill="url(#paint0_linear_56878_18288)" />
              <g filter="url(#filter0_f_56878_18288)">
                <path d="M33.9574 17.4599L29.4098 49.1488L14.691 47.0366L19.5061 13.4836L32.385 15.3318C33.4011 15.4776 34.1051 16.4304 33.9574 17.4599Z" fill="black" fill-opacity="0.2" />
              </g>
              <g filter="url(#filter1_f_56878_18288)">
                <path d="M33.8519 18.2051L29.3043 49.8941L14.5855 47.7818L19.4006 14.2288L32.2796 16.077C33.2957 16.2229 33.9996 17.1757 33.8519 18.2051Z" fill="black" fill-opacity="0.18" />
              </g>
              <path d="M33.9847 17.2731L29.4371 48.962L14.7183 46.8498L19.5334 13.2968L32.4124 15.145C33.4285 15.2908 34.1324 16.2436 33.9847 17.2731Z" fill="url(#paint1_linear_56878_18288)" />
              <path d="M8.73071 23.1611L5.52063 45.5298L20.2394 47.642L23.182 27.1374C23.3297 26.108 22.6257 25.1552 21.6096 25.0093L8.73071 23.1611Z" fill="url(#paint2_linear_56878_18288)" />
            </g>
          </g>
        </g>
        <defs>
          <filter id="filter0_f_56878_18288" x="14.2216" y="13.014" width="20.2248" height="36.6044" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feFlood flood-opacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="0.234783" result="effect1_foregroundBlur_56878_18288" />
          </filter>
          <filter id="filter1_f_56878_18288" x="9.89004" y="9.53315" width="28.6769" height="45.0566" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feFlood flood-opacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="2.34783" result="effect1_foregroundBlur_56878_18288" />
          </filter>
          <linearGradient id="paint0_linear_56878_18288" x1="27.885" y1="3.08065" x2="41.7601" y2="47.4095" gradientUnits="userSpaceOnUse">
            <stop stop-color="#E6AD10" />
            <stop offset="1" stop-color="#C87E0E" />
          </linearGradient>
          <linearGradient id="paint1_linear_56878_18288" x1="19.5322" y1="13.2966" x2="31.6179" y2="47.5844" gradientUnits="userSpaceOnUse">
            <stop stop-color="#F6D751" />
            <stop offset="1" stop-color="#E6AD10" />
          </linearGradient>
          <linearGradient id="paint2_linear_56878_18288" x1="8.72951" y1="23.1609" x2="14.8559" y2="46.0572" gradientUnits="userSpaceOnUse">
            <stop stop-color="#F9E589" />
            <stop offset="1" stop-color="#F6D751" />
          </linearGradient>
          <clipPath id="clip0_56878_18288">
            <rect width="44.6087" height="45.1957" fill="white" transform="translate(6.42016) rotate(8.16664)" />
          </clipPath>
        </defs>
      </svg>
    ),
  },
];

const RADIUS = 230;
const SIZE = 500;
const CENTER = SIZE / 2;
const ICON_SIZE = 50;

export default function MicrosoftOrbit() {
  const groupRef = useRef(null);
  const iconRefs = useRef([]);
  const angleRef = useRef(0);
  const rafRef = useRef(null);

  useEffect(() => {
    const speed = 0.3;
    const animate = () => {
      angleRef.current = (angleRef.current + speed) % 360;
      if (groupRef.current) {
        groupRef.current.style.transform = `rotate(${angleRef.current}deg)`;
      }
      // Counter-rotate each icon to keep them upright
      iconRefs.current.forEach((iconEl) => {
        if (iconEl) {
          iconEl.style.transform = `rotate(-${angleRef.current}deg)`;
        }
      });
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem 0",
        minHeight: 460,
      }}

      className="rotate-y-30  w-fit rotate-x-35 relative"
    >

      <div className="absolute inset-0 bg-linear-to-l -rotate-45 from-white via-white/30 z-10"></div>
   
      <div style={{ position: "relative", width: SIZE, height: SIZE }}>
        <div
          ref={groupRef}
          style={{
            position: "absolute",
            inset: 0,
            transformOrigin: `${CENTER}px ${CENTER}px`,
            willChange: "transform",
          }}
        >
          <svg
            width={SIZE}
            height={SIZE}
            viewBox={`0 0 ${SIZE} ${SIZE}`}
            style={{ position: "absolute", inset: 0 }}
          >
            <defs>
              <linearGradient id="fadeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(128,128,128,0.25)" stopOpacity="1" />
                <stop offset="50%" stopColor="rgba(128,128,128,0.25)" stopOpacity="1" />
                <stop offset="100%" stopColor="rgba(128,128,128,0.25)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <circle
              cx={CENTER}
              cy={CENTER}
              r={RADIUS}
              fill="none"
              stroke="url(#fadeGradient)"
              strokeWidth="1.5"
              strokeDasharray="6 4"
            />
          </svg>

          {products.map((p, i) => {
            const angle = (2 * Math.PI * i) / products.length - Math.PI / 2;
            const x = CENTER + RADIUS * Math.cos(angle) - ICON_SIZE / 2;
            const y = CENTER + RADIUS * Math.sin(angle) - ICON_SIZE / 2;
            
            return (
              <div
                key={p.name}
                title={p.name}
                ref={(el) => (iconRefs.current[i] = el)}
                style={{
                  position: "absolute",
                  left: x,
                  top: y,
                  width: ICON_SIZE,
                  height: ICON_SIZE,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: 8,
                  cursor: "default",
                  transformOrigin: "center",
                  willChange: "transform",
                }}

              >
                {p.svg}
              </div>
            );
          })}
        </div>
        
       
      </div>
    </div>
  );
}