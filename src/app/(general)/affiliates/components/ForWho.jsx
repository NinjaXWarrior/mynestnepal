import React from 'react';
import { Code2, Building2, TrendingUp, Users, FileText, Megaphone } from 'lucide-react';

const NestAffiliateSection = () => {
  const targetAudience = [
    {
      id: 1,
      title: "Developers",
      description: "Recommend trusted hosting solutions to your clients and network. Earn competitive commissions on every referral.",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="64" height="46" viewBox="0 0 64 46" fill="none">
  <g clip-path="url(#clip0_59231_17357)">
    <path d="M20.5714 0V45.7143H10.8259V9.1741H10.5558L0 15.7366V7.16518L11.4111 0H20.5714Z" fill="#1D6ECB"/>
    <path d="M54.8605 0H27.4319C22.3825 0 18.2891 4.0934 18.2891 9.14286V36.5714C18.2891 41.6209 22.3825 45.7143 27.4319 45.7143H54.8605C59.91 45.7143 64.0033 41.6209 64.0033 36.5714V9.14286C64.0033 4.0934 59.91 0 54.8605 0Z" fill="#EFEAFF"/>
    <path d="M54.8605 0H27.4319C22.3825 0 18.2891 4.0934 18.2891 9.14286V36.5714C18.2891 41.6209 22.3825 45.7143 27.4319 45.7143H54.8605C59.91 45.7143 64.0033 41.6209 64.0033 36.5714V9.14286C64.0033 4.0934 59.91 0 54.8605 0Z" fill="url(#paint0_linear_59231_17357)"/>
    <path d="M44.6129 31.8665C42.8511 31.8665 41.1654 31.1712 39.9272 29.9237C38.6892 28.676 37.9844 26.9903 37.9844 25.2379C37.9844 23.476 38.6892 21.7903 39.9272 20.5522C41.1749 19.3046 42.8606 18.6094 44.6129 18.6094C46.3749 18.6094 48.0606 19.3046 49.2987 20.5522C50.5463 21.7998 51.2415 23.4855 51.2415 25.2379C51.2415 26.9998 50.5463 28.6855 49.2987 29.9237C48.0511 31.1617 46.3654 31.8665 44.6129 31.8665Z" stroke="#045DC3" stroke-width="2.28571" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M36.8019 14.381L31.1829 24.143C30.7733 24.8573 31.2876 25.743 32.1067 25.743H43.4971C44.3256 25.743 44.8399 24.8478 44.4209 24.1335L38.6495 14.3715C38.2304 13.6667 37.2115 13.6762 36.8019 14.381Z" stroke="#045DC3" stroke-width="2.28571" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <defs>
    <linearGradient id="paint0_linear_59231_17357" x1="12.8033" y1="-45.7143" x2="66.2248" y2="-42.0258" gradientUnits="userSpaceOnUse">
      <stop stop-color="#89BFFF"/>
      <stop offset="0.37627" stop-color="#E6F2FF"/>
      <stop offset="0.581731" stop-color="#EBF4FF"/>
      <stop offset="1" stop-color="#89BFFF"/>
    </linearGradient>
    <clipPath id="clip0_59231_17357">
      <rect width="64" height="45.7143" fill="white"/>
    </clipPath>
  </defs>
</svg>
    },
    {
      id: 2,
      title: "Agencies",
      description: "Expand your service offerings. Earn new income by providing your clients with reliable Ultahost solutions.",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="64" height="40" viewBox="0 0 64 40" fill="none">
  <g clip-path="url(#clip0_59231_17373)">
    <path d="M0.391892 40V33.9884L14.6764 20.9827C15.8912 19.8266 16.9101 18.7861 17.7331 17.8613C18.5691 16.9364 19.2027 16.0308 19.6338 15.1445C20.0649 14.2453 20.2804 13.2755 20.2804 12.2351C20.2804 11.079 20.0126 10.0835 19.477 9.24856C18.9414 8.40077 18.2099 7.75209 17.2824 7.3025C16.355 6.84008 15.3034 6.60886 14.1277 6.60886C12.8998 6.60886 11.8286 6.85292 10.9142 7.34104C9.99977 7.82916 9.29437 8.52922 8.79797 9.44123C8.30158 10.3532 8.05338 11.4387 8.05338 12.6975H0C0 10.1156 0.594369 7.87412 1.78311 5.97303C2.97185 4.07193 4.63739 2.60116 6.77973 1.56069C8.92207 0.520231 11.391 0 14.1865 0C17.0604 0 19.5619 0.500964 21.6912 1.50289C23.8336 2.49197 25.4991 3.86641 26.6878 5.6262C27.8766 7.386 28.4709 9.4027 28.4709 11.6763C28.4709 13.1663 28.1705 14.6371 27.5696 16.0886C26.9818 17.5401 25.9302 19.1522 24.4149 20.9249C22.8995 22.6847 20.7637 24.7977 18.0074 27.264L12.1486 32.9094V33.1792H29V40H0.391892Z" fill="#1D6ECB"/>
    <path d="M56 0H32C27.5817 0 24 3.58172 24 8V32C24 36.4183 27.5817 40 32 40H56C60.4183 40 64 36.4183 64 32V8C64 3.58172 60.4183 0 56 0Z" fill="#EFEAFF"/>
    <path d="M56 0H32C27.5817 0 24 3.58172 24 8V32C24 36.4183 27.5817 40 32 40H56C60.4183 40 64 36.4183 64 32V8C64 3.58172 60.4183 0 56 0Z" fill="url(#paint0_linear_59231_17373)"/>
    <path d="M40.4133 28.125C38.68 27.175 37.655 25.4667 37.7133 23.1833C37.8217 19.1417 42.2384 18.225 42.1551 11.875C42.1551 11.875 50.2884 16.6917 50.2884 23.1833C50.2884 24.525 49.8051 25.8417 48.9134 26.875C48.5967 27.225 48.2383 27.55 47.83 27.8333" stroke="#045DC3" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M40.4141 28.1237C40.9141 27.3905 41.5058 26.6238 42.2225 25.6821C43.2308 24.3571 45.2058 24.3237 46.2642 25.607C46.7892 26.2487 47.3392 26.9987 47.8225 27.8237" stroke="#045DC3" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <defs>
    <linearGradient id="paint0_linear_59231_17373" x1="19.2" y1="-40" x2="65.9438" y2="-36.7726" gradientUnits="userSpaceOnUse">
      <stop stop-color="#89BFFF"/>
      <stop offset="0.37627" stop-color="#E6F2FF"/>
      <stop offset="0.581731" stop-color="#EBF4FF"/>
      <stop offset="1" stop-color="#89BFFF"/>
    </linearGradient>
    <clipPath id="clip0_59231_17373">
      <rect width="64" height="40" fill="white"/>
    </clipPath>
  </defs>
</svg>
    },
    {
      id: 3,
      title: "Affiliate Marketers",
      description: "Maximize your earnings in the hosting niche with high conversion rates and competitive commissions.",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="64" height="40" viewBox="0 0 64 40" fill="none">
  <g clip-path="url(#clip0_59231_17390)">
    <path d="M14.398 40C11.6308 40 9.16629 39.512 7.00443 38.5361C4.85492 37.5475 3.15632 36.1914 1.90861 34.4677C0.673265 32.7313 0.0370604 30.7288 0 28.4601H8.07918C8.1286 29.4106 8.43126 30.2471 8.98716 30.9696C9.55543 31.6793 10.309 32.2307 11.2479 32.6236C12.1867 33.0165 13.2429 33.2129 14.4165 33.2129C15.6395 33.2129 16.7204 32.9911 17.6593 32.5475C18.5982 32.1039 19.3332 31.4892 19.8644 30.7034C20.3956 29.9176 20.6612 29.0114 20.6612 27.9848C20.6612 26.9455 20.3771 26.0266 19.8088 25.2281C19.2529 24.417 18.4499 23.7833 17.3999 23.327C16.3622 22.8707 15.1268 22.6426 13.6938 22.6426H10.1546V16.597H13.6938C14.9045 16.597 15.9731 16.3815 16.8996 15.9506C17.8384 15.5196 18.5673 14.924 19.0861 14.1635C19.605 13.3904 19.8644 12.4905 19.8644 11.4639C19.8644 10.488 19.6359 9.63245 19.1788 8.89734C18.7341 8.14956 18.104 7.56654 17.2887 7.14829C16.4857 6.73004 15.5469 6.52091 14.4721 6.52091C13.385 6.52091 12.3906 6.7237 11.4887 7.12928C10.5869 7.52218 9.86426 8.08618 9.32071 8.82129C8.77715 9.5564 8.48685 10.4183 8.44979 11.4068H0.75974C0.7968 9.1635 1.42065 7.18631 2.63129 5.47529C3.84194 3.76426 5.4726 2.42712 7.52328 1.46388C9.58631 0.487959 11.9149 0 14.5092 0C17.1281 0 19.4197 0.487959 21.3839 1.46388C23.3481 2.4398 24.8738 3.75792 25.9609 5.41825C27.0603 7.06591 27.6039 8.91635 27.5915 10.9696C27.6039 13.1496 26.943 14.9683 25.6088 16.4259C24.287 17.8834 22.5637 18.8086 20.4389 19.2015V19.5057C23.2307 19.8733 25.3555 20.8682 26.8133 22.4905C28.2833 24.1001 29.0122 26.1153 28.9998 28.5361C29.0122 30.7541 28.3883 32.725 27.1283 34.4487C25.8806 36.1724 24.1573 37.5285 21.9583 38.5171C19.7594 39.5057 17.2393 40 14.398 40Z" fill="#1D6ECB"/>
    <path d="M56 0H32C27.5817 0 24 3.58172 24 8V32C24 36.4183 27.5817 40 32 40H56C60.4183 40 64 36.4183 64 32V8C64 3.58172 60.4183 0 56 0Z" fill="#EFEAFF"/>
    <path d="M56 0H32C27.5817 0 24 3.58172 24 8V32C24 36.4183 27.5817 40 32 40H56C60.4183 40 64 36.4183 64 32V8C64 3.58172 60.4183 0 56 0Z" fill="url(#paint0_linear_59231_17390)"/>
    <path d="M39.0779 21.0686H41.6529V27.0686C41.6529 28.4686 42.4112 28.752 43.3362 27.702L49.6446 20.5353C50.4196 19.6603 50.0946 18.9353 48.9196 18.9353H46.3446V12.9353C46.3446 11.5353 45.5862 11.252 44.6612 12.302L38.3529 19.4686C37.5862 20.352 37.9112 21.0686 39.0779 21.0686Z" stroke="#045DC3" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <defs>
    <linearGradient id="paint0_linear_59231_17390" x1="19.2" y1="-40" x2="65.9438" y2="-36.7726" gradientUnits="userSpaceOnUse">
      <stop stop-color="#89BFFF"/>
      <stop offset="0.37627" stop-color="#E6F2FF"/>
      <stop offset="0.581731" stop-color="#EBF4FF"/>
      <stop offset="1" stop-color="#89BFFF"/>
    </linearGradient>
    <clipPath id="clip0_59231_17390">
      <rect width="64" height="40" fill="white"/>
    </clipPath>
  </defs>
</svg>
    },
    {
      id: 4,
      title: "Ultahost Customers",
      description: "Love Ultahost? Refer friends and family to the hosting you trust and get rewarded for every sign-up.",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="64" height="40" viewBox="0 0 64 40" fill="none">
  <g clip-path="url(#clip0_59231_17405)">
    <path d="M0 32.9688V26.3086L17.0896 0H22.9661V9.21875H19.4882L8.71472 25.8789V26.1914H33V32.9688H0ZM19.6481 40V30.9375L19.808 27.9883V0H27.9231V40H19.6481Z" fill="#1D6ECB"/>
    <path d="M56 0H32C27.5817 0 24 3.58172 24 8V32C24 36.4183 27.5817 40 32 40H56C60.4183 40 64 36.4183 64 32V8C64 3.58172 60.4183 0 56 0Z" fill="#EFEAFF"/>
    <path d="M56 0H32C27.5817 0 24 3.58172 24 8V32C24 36.4183 27.5817 40 32 40H56C60.4183 40 64 36.4183 64 32V8C64 3.58172 60.4183 0 56 0Z" fill="url(#paint0_linear_59231_17405)"/>
    <path d="M46.4141 11.668H41.5808C41.0141 11.668 40.2141 12.0013 39.8141 12.4013L36.3975 15.818C35.9975 16.218 35.6641 17.018 35.6641 17.5847V22.418C35.6641 22.9847 35.9975 23.7847 36.3975 24.1847L39.8141 27.6013C40.2141 28.0013 41.0141 28.3347 41.5808 28.3347H46.4141C46.9808 28.3347 47.7808 28.0013 48.1808 27.6013L51.5975 24.1847C51.9975 23.7847 52.3308 22.9847 52.3308 22.418V17.5847C52.3308 17.018 51.9975 16.218 51.5975 15.818L48.1808 12.4013C47.7808 12.0013 46.9808 11.668 46.4141 11.668Z" stroke="#045DC3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M38.1172 25.9005L49.9005 14.1172" stroke="#045DC3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <defs>
    <linearGradient id="paint0_linear_59231_17405" x1="19.2" y1="-40" x2="65.9438" y2="-36.7726" gradientUnits="userSpaceOnUse">
      <stop stop-color="#89BFFF"/>
      <stop offset="0.37627" stop-color="#E6F2FF"/>
      <stop offset="0.581731" stop-color="#EBF4FF"/>
      <stop offset="1" stop-color="#89BFFF"/>
    </linearGradient>
    <clipPath id="clip0_59231_17405">
      <rect width="64" height="40" fill="white"/>
    </clipPath>
  </defs>
</svg>
    },
    {
      id: 5,
      title: "Content Publishers",
      description: "Monetize your platform by recommending reliable hosting. Earn commissions by providing value to your audience.",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="64" height="40" viewBox="0 0 64 40" fill="none">
  <g clip-path="url(#clip0_59231_17422)">
    <path d="M14.2775 40C11.5543 40 9.12652 39.499 6.99422 38.4971C4.87476 37.4952 3.19204 36.1143 1.94605 34.3545C0.700064 32.5947 0.0513809 30.578 0 28.3044H8.09248C8.1824 29.833 8.82466 31.0726 10.0193 32.0231C11.2139 32.9737 12.6333 33.4489 14.2775 33.4489C15.5877 33.4489 16.7437 33.1599 17.7457 32.5819C18.7604 31.991 19.5504 31.1753 20.1156 30.1349C20.6936 29.0816 20.9827 27.8741 20.9827 26.5125C20.9827 25.1252 20.6872 23.9049 20.0963 22.8516C19.5183 21.7983 18.7155 20.9762 17.6879 20.3854C16.6602 19.7945 15.4849 19.4926 14.1618 19.4798C13.0058 19.4798 11.8818 19.7174 10.79 20.1927C9.71098 20.668 8.86962 21.3166 8.2659 22.1387L0.847784 20.8092L2.71676 0H26.8401V6.82081H9.59537L8.57418 16.7052H8.80539C9.49903 15.729 10.5459 14.9197 11.946 14.2775C13.3462 13.6352 14.9133 13.3141 16.6474 13.3141C19.0238 13.3141 21.1432 13.8728 23.0058 14.9904C24.8683 16.1079 26.3391 17.6429 27.4181 19.5954C28.4971 21.535 29.0302 23.7701 29.0173 26.3006C29.0302 28.9595 28.4136 31.3231 27.1676 33.3911C25.9345 35.4464 24.2068 37.0649 21.9846 38.2466C19.7752 39.4155 17.2062 40 14.2775 40Z" fill="#1D6ECB"/>
    <path d="M56 0H32C27.5817 0 24 3.58172 24 8V32C24 36.4183 27.5817 40 32 40H56C60.4183 40 64 36.4183 64 32V8C64 3.58172 60.4183 0 56 0Z" fill="#EFEAFF"/>
    <path d="M56 0H32C27.5817 0 24 3.58172 24 8V32C24 36.4183 27.5817 40 32 40H56C60.4183 40 64 36.4183 64 32V8C64 3.58172 60.4183 0 56 0Z" fill="url(#paint0_linear_59231_17422)"/>
    <path d="M37.7474 16.3503C38.898 16.3503 39.8308 15.4175 39.8308 14.2669C39.8308 13.1163 38.898 12.1836 37.7474 12.1836C36.5968 12.1836 35.6641 13.1163 35.6641 14.2669C35.6641 15.4175 36.5968 16.3503 37.7474 16.3503Z" stroke="#045DC3" stroke-width="2" stroke-linejoin="round"/>
    <path d="M50.762 15.3169C51.6272 15.3169 52.3286 14.6155 52.3286 13.7503C52.3286 12.885 51.6272 12.1836 50.762 12.1836C49.8967 12.1836 49.1953 12.885 49.1953 13.7503C49.1953 14.6155 49.8967 15.3169 50.762 15.3169Z" stroke="#045DC3" stroke-width="2" stroke-linejoin="round"/>
    <path d="M46.5979 27.8169C47.4631 27.8169 48.1646 27.1155 48.1646 26.2503C48.1646 25.385 47.4631 24.6836 46.5979 24.6836C45.7326 24.6836 45.0312 25.385 45.0312 26.2503C45.0312 27.1155 45.7326 27.8169 46.5979 27.8169Z" stroke="#045DC3" stroke-width="2" stroke-linejoin="round"/>
    <path d="M45.5625 23.6504L46.0792 24.6921" stroke="#045DC3" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M44 23.6406C45.7259 23.6406 47.125 22.2415 47.125 20.5156C47.125 18.7897 45.7259 17.3906 44 17.3906C42.2741 17.3906 40.875 18.7897 40.875 20.5156C40.875 22.2415 42.2741 23.6406 44 23.6406Z" stroke="#045DC3" stroke-width="2" stroke-linejoin="round"/>
    <path d="M48.1604 16.3516L46.5938 17.9183" stroke="#045DC3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M39.3125 16.3516L41.3958 18.4349" stroke="#045DC3" stroke-width="2" stroke-linecap="round"/>
  </g>
  <defs>
    <linearGradient id="paint0_linear_59231_17422" x1="19.2" y1="-40" x2="65.9438" y2="-36.7726" gradientUnits="userSpaceOnUse">
      <stop stop-color="#89BFFF"/>
      <stop offset="0.37627" stop-color="#E6F2FF"/>
      <stop offset="0.581731" stop-color="#EBF4FF"/>
      <stop offset="1" stop-color="#89BFFF"/>
    </linearGradient>
    <clipPath id="clip0_59231_17422">
      <rect width="64" height="40" fill="white"/>
    </clipPath>
  </defs>
</svg>
    },
    {
      id: 6,
      title: "Influencers",
      description: "Transform your influence into income. Promote Ultahost to your followers and earn on every successful referral.",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="64" height="40" viewBox="0 0 64 40" fill="none">
  <g clip-path="url(#clip0_59231_17443)">
    <path d="M14.976 38.9998C13.0476 38.9874 11.1862 38.66 9.39205 38.0174C7.61006 37.3748 6.01115 36.3306 4.59533 34.8848C3.1795 33.439 2.05661 31.5236 1.22664 29.1386C0.40888 26.7537 0 23.825 0 20.3526C0.0122054 17.1644 0.372264 14.316 1.08018 11.8074C1.80029 9.28655 2.82555 7.14873 4.15593 5.39398C5.49853 3.63924 7.10354 2.30465 8.97096 1.3902C10.8384 0.4634 12.9316 0 15.2506 0C17.7527 0 19.9619 0.494295 21.8782 1.48288C23.7944 2.45911 25.3323 3.78753 26.4918 5.46813C27.6635 7.14873 28.3714 9.03322 28.6155 11.1216H20.798C20.4928 9.79938 19.8521 8.76136 18.8756 8.00756C17.8992 7.25377 16.6909 6.87687 15.2506 6.87687C12.8096 6.87687 10.9543 7.95196 9.68497 10.1021C8.42782 12.2523 7.78704 15.1748 7.76263 18.8697H8.01894C8.58039 17.7452 9.33712 16.7875 10.2891 15.9966C11.2534 15.1934 12.3457 14.5817 13.5663 14.1615C14.799 13.729 16.0989 13.5128 17.4659 13.5128C19.6873 13.5128 21.6646 14.0441 23.3977 15.1069C25.1309 16.1572 26.4979 17.603 27.4987 19.4443C28.4996 21.2855 29 23.3925 29 25.7651C29 28.3354 28.408 30.6215 27.2241 32.6234C26.0524 34.6253 24.4108 36.1947 22.2992 37.3316C20.1999 38.4561 17.7588 39.0122 14.976 38.9998ZM14.9394 32.6975C16.1599 32.6975 17.2523 32.401 18.2165 31.8078C19.1808 31.2147 19.9375 30.4114 20.4867 29.3981C21.036 28.3848 21.3106 27.248 21.3106 25.9875C21.3106 24.7271 21.036 23.5964 20.4867 22.5954C19.9497 21.5945 19.2052 20.7974 18.2532 20.2043C17.3011 19.6111 16.2149 19.3145 14.9943 19.3145C14.0789 19.3145 13.2306 19.4875 12.4495 19.8335C11.6806 20.1796 11.0032 20.6615 10.4173 21.2794C9.84365 21.8972 9.39205 22.614 9.0625 23.4295C8.73295 24.2328 8.56818 25.0916 8.56818 26.006C8.56818 27.2294 8.8428 28.3478 9.39205 29.3611C9.95349 30.3744 10.7102 31.1838 11.6622 31.7893C12.6265 32.3948 13.7189 32.6975 14.9394 32.6975Z" fill="#1D6ECB"/>
    <path d="M56 0H32C27.5817 0 24 3.58172 24 8V32C24 36.4183 27.5817 40 32 40H56C60.4183 40 64 36.4183 64 32V8C64 3.58172 60.4183 0 56 0Z" fill="#EFEAFF"/>
    <path d="M56 0H32C27.5817 0 24 3.58172 24 8V32C24 36.4183 27.5817 40 32 40H56C60.4183 40 64 36.4183 64 32V8C64 3.58172 60.4183 0 56 0Z" fill="url(#paint0_linear_59231_17443)"/>
    <path d="M46.5261 18.9761L51.2427 15.8178C51.7177 15.5011 51.8427 14.8511 51.5261 14.3844L50.0094 12.1261C49.6927 11.6511 49.0427 11.5261 48.5761 11.8428L43.8594 15.0011L46.5261 18.9761Z" stroke="#045DC3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M44.1455 15.4004L40.1641 18.067L42.2973 21.252L46.2787 18.5855L44.1455 15.4004Z" stroke="#045DC3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M38.8601 23.2509L42.1517 21.0509L40.2851 18.2676L36.9934 20.4676C36.6101 20.7259 36.5101 21.2426 36.7684 21.6259L37.7101 23.0259C37.9601 23.4009 38.4767 23.5009 38.8601 23.2509Z" stroke="#045DC3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M44.0464 20.166L40.3047 28.3327" stroke="#045DC3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M44 20.166L47.7 28.3327" stroke="#045DC3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <defs>
    <linearGradient id="paint0_linear_59231_17443" x1="19.2" y1="-40" x2="65.9438" y2="-36.7726" gradientUnits="userSpaceOnUse">
      <stop stop-color="#89BFFF"/>
      <stop offset="0.37627" stop-color="#E6F2FF"/>
      <stop offset="0.581731" stop-color="#EBF4FF"/>
      <stop offset="1" stop-color="#89BFFF"/>
    </linearGradient>
    <clipPath id="clip0_59231_17443">
      <rect width="64" height="40" fill="white"/>
    </clipPath>
  </defs>
</svg>
    }
  ];

  return (
    <section className=" py-16 px-4 sm:px-6 lg:px-8 ">
      <div className="container mx-auto text-center">
        {/* Top Badge */}
        <span className="inline-block bg-[#E7F2FF] border border-blue-100 text-slate-700 text-xs font-bold tracking-wider uppercase px-4 py-1.5 rounded-full mb-6">
          Beginner? No Problem
        </span>
        
        {/* Main Heading */}
        <h2 className="text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight mb-16">
          Who is Nest Affiliate Program For?
        </h2>

        {/* 3x2 Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12 text-left">
          {targetAudience.map((item) => (
            <div key={item.id} className="flex items-start space-x-4">
              {/* Styled Number + Icon Badge Container */}
              <div className="flex items-center shrink-0">
               
                <div className="">
                  {item.icon}
                </div>
              </div>
              
              {/* Content */}
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-slate-800 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-[#2D2D2D] text-[16px] leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NestAffiliateSection;