import StackedCarousel from "@/components/reusables/StackedCarousel";
import Image from "next/image";

export default function WorkspaceFeaturesPage() {
  return (
    <section className="bg-[#F5F5F7] space-y-16 relative overflow-hidden py-8 sm:py-12 lg:py-16">
      <div className="container relative z-50 px-4 sm:px-6 lg:px-8 mx-auto">
        {/* 1. WRITER CAROUSEL */}
        <StackedCarousel
          title="Zoho Writer"
          subtitle="Minimalistic and easy-to-use word processor crafted mindfully to serve all your writing needs."
          iconHeader={<svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 38 38" fill="none">
  <mask id="mask0_58966_39546" style={{maskType:"luminance"}} maskUnits="userSpaceOnUse" x="0" y="0" width="38" height="38">
    <path d="M37.3333 0H0V37.3333H37.3333V0Z" fill="white"/>
  </mask>
  <g mask="url(#mask0_58966_39546)">
    <mask id="mask1_58966_39546" style={{maskType:"luminance"}} maskUnits="userSpaceOnUse" x="0" y="2" width="38" height="34">
      <path d="M37.3333 2.19922H0V35.1366H37.3333V2.19922Z" fill="white"/>
    </mask>
    <g mask="url(#mask1_58966_39546)">
      <g opacity="0.9">
        <mask id="mask2_58966_39546" style={{maskType:"luminance"}} maskUnits="userSpaceOnUse" x="0" y="2" width="33" height="34">
          <path d="M32.3227 2.19922H0V35.1366H32.3227V2.19922Z" fill="white"/>
        </mask>
        <g mask="url(#mask2_58966_39546)">
          <path d="M11.7533 13.1519H7.68267C7.39808 13.142 7.12846 13.0219 6.93065 12.8171C6.73283 12.6123 6.62227 12.3386 6.62227 12.0539C6.62227 11.7691 6.73283 11.4955 6.93065 11.2907C7.12846 11.0858 7.39808 10.9658 7.68267 10.9559H11.7533C11.9007 10.9507 12.0477 10.9753 12.1854 11.0282C12.3231 11.0811 12.4487 11.1611 12.5548 11.2636C12.6609 11.3661 12.7453 11.4888 12.8029 11.6246C12.8606 11.7604 12.8903 11.9064 12.8903 12.0539C12.8903 12.2014 12.8606 12.3474 12.8029 12.4832C12.7453 12.6189 12.6609 12.7417 12.5548 12.8442C12.4487 12.9466 12.3231 13.0267 12.1854 13.0796C12.0477 13.1324 11.9007 13.157 11.7533 13.1519ZM29.036 35.1372H3.288C2.41537 35.1362 1.57886 34.7887 0.962319 34.1711C0.345776 33.5536 -0.000353808 32.7165 2.71391e-07 31.8439V5.48655C0.0014115 4.61508 0.34832 3.77972 0.964673 3.16362C1.58102 2.54751 2.41652 2.20094 3.288 2.19989H31.2133C31.3607 2.19475 31.5077 2.21935 31.6454 2.27221C31.7831 2.32508 31.9087 2.40513 32.0148 2.5076C32.1209 2.61006 32.2053 2.73284 32.2629 2.86862C32.3206 3.0044 32.3503 3.15039 32.3503 3.29789C32.3503 3.44539 32.3206 3.59138 32.2629 3.72715C32.2053 3.86293 32.1209 3.98571 32.0148 4.08817C31.9087 4.19064 31.7831 4.27069 31.6454 4.32356C31.5077 4.37643 31.3607 4.40102 31.2133 4.39589H3.288C2.99872 4.39624 2.72137 4.51122 2.5167 4.71564C2.31202 4.92007 2.19671 5.19728 2.196 5.48655V31.8439C2.19671 32.1332 2.31202 32.4104 2.5167 32.6148C2.72137 32.8192 2.99872 32.9342 3.288 32.9346H29.036C29.3261 32.9353 29.6046 32.8208 29.8104 32.6163C30.0161 32.4118 30.1323 32.134 30.1333 31.8439V20.7359C30.1333 20.4449 30.2489 20.1657 30.4547 19.96C30.6605 19.7542 30.9396 19.6386 31.2307 19.6386C31.5217 19.6386 31.8008 19.7542 32.0066 19.96C32.2124 20.1657 32.328 20.4449 32.328 20.7359V31.8439C32.3269 32.7152 31.9803 33.5506 31.3642 34.1667C30.7481 34.7829 29.9127 35.1295 29.0413 35.1306" fill="#226DB4"/>
        </g>
      </g>
      <path d="M7.64634 19.8108C7.36175 19.8009 7.09213 19.6809 6.89432 19.4761C6.6965 19.2712 6.58594 18.9976 6.58594 18.7128C6.58594 18.4281 6.6965 18.1545 6.89432 17.9496C7.09213 17.7448 7.36175 17.6248 7.64634 17.6148L18.0637 17.6042C18.2111 17.599 18.358 17.6236 18.4957 17.6765C18.6334 17.7294 18.7591 17.8094 18.8652 17.9119C18.9713 18.0144 19.0556 18.1371 19.1133 18.2729C19.1709 18.4087 19.2006 18.5547 19.2006 18.7022C19.2006 18.8497 19.1709 18.9957 19.1133 19.1314C19.0556 19.2672 18.9713 19.39 18.8652 19.4925C18.7591 19.5949 18.6334 19.675 18.4957 19.7279C18.358 19.7807 18.2111 19.8053 18.0637 19.8002L7.64634 19.8108Z" fill="#226DB4"/>
      <path d="M7.64634 26.3597C7.36175 26.3498 7.09213 26.2297 6.89432 26.0249C6.6965 25.8201 6.58594 25.5464 6.58594 25.2617C6.58594 24.9769 6.6965 24.7033 6.89432 24.4985C7.09213 24.2936 7.36175 24.1736 7.64634 24.1637L18.0637 24.153C18.2111 24.1479 18.358 24.1725 18.4957 24.2253C18.6334 24.2782 18.7591 24.3583 18.8652 24.4607C18.9713 24.5632 19.0556 24.686 19.1133 24.8217C19.1709 24.9575 19.2006 25.1035 19.2006 25.251C19.2006 25.3985 19.1709 25.5445 19.1133 25.6803C19.0556 25.8161 18.9713 25.9388 18.8652 26.0413C18.7591 26.1438 18.6334 26.2238 18.4957 26.2767C18.358 26.3296 18.2111 26.3541 18.0637 26.349L7.64634 26.3597Z" fill="#226DB4"/>
      <g opacity="0.9">
        <mask id="mask3_58966_39546" style={{maskType:"luminance"}} maskUnits="userSpaceOnUse" x="23" y="3" width="15" height="17">
          <path d="M37.3337 3.96289H23.0977V19.8629H37.3337V3.96289Z" fill="white"/>
        </mask>
        <g mask="url(#mask3_58966_39546)">
          <path d="M36.2394 19.8601C36.0532 19.8618 35.8696 19.8159 35.7061 19.7267L29.6141 16.3721H29.6034L23.6581 13.0201C23.489 12.9252 23.3481 12.7873 23.2496 12.6202C23.1512 12.4532 23.0988 12.2631 23.0977 12.0692C23.0966 11.8753 23.1469 11.6846 23.2435 11.5165C23.34 11.3484 23.4794 11.2088 23.6475 11.1121L29.7381 7.61208L35.6848 4.11875C35.8505 4.02272 36.0385 3.97169 36.23 3.97072C36.4215 3.96974 36.61 4.01885 36.7767 4.11319C36.9434 4.20752 37.0825 4.34379 37.1803 4.50848C37.2781 4.67317 37.3311 4.86057 37.3341 5.05208V18.7667C37.3346 18.9106 37.3067 19.0531 37.2518 19.1861C37.197 19.3191 37.1164 19.4399 37.0146 19.5415C36.9128 19.6432 36.7919 19.7236 36.6589 19.7783C36.5258 19.833 36.3833 19.8608 36.2394 19.8601ZM30.6795 14.4507L35.1421 16.9067V6.97608L30.8514 9.50141L30.8408 9.50941L26.4195 12.0427L30.6795 14.4507Z" fill="#226DB4"/>
        </g>
      </g>
    </g>
  </g>
</svg>}
          features={[
            {
              title: "Simple Interface",
              description:
                "Enjoy a clean, distraction-free visual layout that hides advanced editing tools until you need them.",
              icon:  <Image
                  src={"/revamp/zoho/simple.png"}
                  height={60}
                  width={60}
                  alt="contextual ui"
                  />,
            },
            {
              title: "Variety of Templates",
              description:
                "Access a rich gallery of standard document layouts to ensure a consistent style across your office.",
              icon:  <Image
                  src={"/revamp/zoho/variety.png"}
                  height={60}
                  width={60}
                  alt="contextual ui"
                  />,
            },
            {
              title: "Focused Writing Experience",
              description:
                "Focus on your current paragraph by fading out the rest of the document to eliminate distractions.",
              icon:  <Image
                  src={"/revamp/zoho/focus.png"}
                  height={60}
                  width={60}
                  alt="contextual ui"
                  />,
            },
            {
              title: "Comfortable Viewing",
              description:
                "Activate our high-contrast dark mode to protect your eyes and write comfortably in low-light rooms.",
              icon: <Image
                  src={"/revamp/zoho/comfort.png"}
                  height={60}
                  width={60}
                  alt="contextual ui"
                  />,
            },
            {
              title: "Internet-Free Work Options",
              description:
                "Write files offline from anywhere, and your changes will sync automatically when you reconnect.",
              icon: <span className="text-2xl text-emerald-500">📶</span>,
            },
          ]}
        />

        {/* 2. SHEET CAROUSEL */}
        <StackedCarousel
          title="Zoho Sheet"
          subtitle="Smart, collaborative, and secure spreadsheet data management for your business."
          iconHeader={<svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 38 38" fill="none">
  <mask id="mask0_58966_36075" style={{maskType:"luminance"}}  maskUnits="userSpaceOnUse" x="0" y="0" width="38" height="38">
    <path d="M37.3333 0H0V37.3333H37.3333V0Z" fill="white"/>
  </mask>
  <g mask="url(#mask0_58966_36075)">
    <g opacity="0.9">
      <mask id="mask1_58966_36075" style={{maskType:"luminance"}} maskUnits="userSpaceOnUse" x="0" y="0" width="32" height="32">
        <path d="M31.7827 0.0136719H0V31.7563H31.7827V0.0136719Z" fill="white"/>
      </mask>
      <g mask="url(#mask1_58966_36075)">
        <path d="M21.32 31.7544H3.28C2.41052 31.753 1.57706 31.407 0.962248 30.7921C0.347434 30.1773 0.00141035 29.3439 0 28.4744L0 3.29305C0.00105775 2.42334 0.346925 1.58954 0.961777 0.974438C1.57663 0.359336 2.41029 0.01313 3.28 0.0117188H28.5013C29.3713 0.0127773 30.2053 0.358828 30.8204 0.973968C31.4356 1.58911 31.7816 2.42311 31.7827 3.29305V21.2931C31.7827 21.5828 31.6675 21.8608 31.4626 22.0657C31.2577 22.2706 30.9798 22.3857 30.69 22.3857C30.4002 22.3857 30.1223 22.2706 29.9174 22.0657C29.7125 21.8608 29.5973 21.5828 29.5973 21.2931V3.29305C29.5973 3.00344 29.4823 2.72568 29.2775 2.52089C29.0727 2.3161 28.795 2.20105 28.5053 2.20105H3.28C2.99038 2.20105 2.71263 2.3161 2.50784 2.52089C2.30305 2.72568 2.188 3.00344 2.188 3.29305V28.4744C2.18835 28.7639 2.30352 29.0414 2.50823 29.2462C2.71294 29.4509 2.99049 29.566 3.28 29.5664H21.324C21.6075 29.5763 21.8762 29.6959 22.0732 29.9C22.2703 30.104 22.3805 30.3767 22.3805 30.6604C22.3805 30.9441 22.2703 31.2167 22.0732 31.4208C21.8762 31.6249 21.6075 31.7445 21.324 31.7544H21.32Z" fill="#089949"/>
      </g>
    </g>
    <g opacity="0.9">
      <mask id="mask2_58966_36075" style={{maskType:"luminance"}} maskUnits="userSpaceOnUse" x="10" y="4" width="4" height="28">
        <path d="M13.1098 4.38281H10.9258V31.7561H13.1098V4.38281Z" fill="white"/>
      </mask>
      <g mask="url(#mask2_58966_36075)">
        <path d="M12.0217 31.7562C11.7322 31.7558 11.4546 31.6407 11.2499 31.436C11.0452 31.2312 10.93 30.9537 10.9297 30.6642V5.47353C10.9297 5.18373 11.0448 4.90581 11.2497 4.70089C11.4546 4.49598 11.7326 4.38086 12.0224 4.38086C12.3121 4.38086 12.5901 4.49598 12.795 4.70089C12.9999 4.90581 13.115 5.18373 13.115 5.47353V30.6629C13.1157 30.8066 13.0879 30.9491 13.0332 31.0821C12.9785 31.2151 12.898 31.3359 12.7964 31.4375C12.6947 31.5392 12.5739 31.6197 12.4409 31.6744C12.308 31.7291 12.1655 31.7569 12.0217 31.7562Z" fill="#089949"/>
      </g>
    </g>
    <g opacity="0.9">
      <mask id="mask3_58966_36075" style={{maskType:"luminance"}} maskUnits="userSpaceOnUse" x="4" y="10" width="34" height="28">
        <path d="M37.3342 10.9375H4.41016V37.3215H37.3342V10.9375Z" fill="white"/>
      </mask>
      <g mask="url(#mask3_58966_36075)">
        <path d="M30.6954 13.1235H5.50606C5.21645 13.1235 4.93869 13.0084 4.7339 12.8036C4.52911 12.5988 4.41406 12.3211 4.41406 12.0315C4.41406 11.7418 4.52911 11.4641 4.7339 11.2593C4.93869 11.0545 5.21645 10.9395 5.50606 10.9395H30.6954C30.985 10.9395 31.2628 11.0545 31.4676 11.2593C31.6723 11.4641 31.7874 11.7418 31.7874 12.0315C31.7874 12.3211 31.6723 12.5988 31.4676 12.8036C31.2628 13.0084 30.985 13.1235 30.6954 13.1235ZM27.2887 37.3235C27.1937 37.3242 27.099 37.3117 27.0074 37.2861C26.8217 37.2362 26.6524 37.1383 26.5165 37.0024C26.3805 36.8664 26.2827 36.6971 26.2327 36.5115L22.9647 24.2875C22.9155 24.1029 22.9156 23.9086 22.9652 23.7241C23.0147 23.5396 23.1119 23.3714 23.247 23.2364C23.382 23.1013 23.5503 23.0041 23.7347 22.9546C23.9192 22.905 24.1135 22.9049 24.2981 22.9541L36.5221 26.2275C36.708 26.2764 36.8778 26.3735 37.0144 26.5088C37.151 26.6442 37.2495 26.8131 37.3002 26.9985C37.3509 27.184 37.3518 27.3796 37.303 27.5656C37.2542 27.7516 37.1573 27.9214 37.0221 28.0581L28.0754 37.0048C27.8651 37.21 27.5826 37.3244 27.2887 37.3235ZM25.5554 25.5555L27.8501 34.1181L34.1167 27.8515L25.5554 25.5555Z" fill="#089949"/>
      </g>
    </g>
  </g>
</svg>}
          features={[
            {
              title: "Helpful Templates",
              description:
                "Choose from pre-built spreadsheets to track your business budgets and manage projects in seconds.",
              icon: <Image
                  src={"/revamp/zoho/helpful.png"}
                  height={60}
                  width={60}
                  alt="contextual ui"
                  />,
            },
            {
              title: "Pre-Defined Functions",
              description:
                "Perform quick calculations using over 350 built-in mathematical formulas and financial models.",
              icon: (
                <Image
                  src={"/revamp/zoho/predefined.png"}
                  height={60}
                  width={60}
                  alt="contextual ui"
                  />
              ),
            },
            {
              title: "Custom Functions",
              description:
                "Build custom formulas with minimal coding using Deluge scripts to solve unique business tasks.",
              icon: <Image
                  src={"/revamp/zoho/custom.png"}
                  height={60}
                  width={60}
                  alt="contextual ui"
                  />,
            },
            {
              title: "Automatic Data Cleaning",
              description:
                "Clean your tables instantly by identifying duplicates and filling in missing cell data in one click.",
              icon: <Image
                  src={"/revamp/zoho/autocleaner.png"}
                  height={60}
                  width={60}
                  alt="contextual ui"
                  />,
            },
            {
              title: "Race Charts",
              description:
                "Transform your numbers into dynamic, animated bar charts for advanced visual data presentations.",
              icon: <span className="text-2xl text-emerald-500">📈</span>,
            },
          ]}
        />

        {/* 3. SHOW CAROUSEL */}
        <StackedCarousel
          title="Zoho Show"
          subtitle="Create and deliver engaging presentations from anywhere in the world."
          iconHeader={<svg xmlns="http://www.w3.org/2000/svg" width="38" height="30" viewBox="0 0 38 30" fill="none">
            <path d="M29.7212 29.9027C29.4305 29.9027 29.1517 29.7872 28.9462 29.5817C28.7407 29.3761 28.6252 29.0973 28.6252 28.8067C28.6252 28.516 28.7407 28.2372 28.9462 28.0317C29.1517 27.8261 29.4305 27.7107 29.7212 27.7107C30.0108 27.7107 30.2886 27.5956 30.4934 27.3908C30.6981 27.186 30.8132 26.9083 30.8132 26.6187V5.45733C30.8081 5.3101 30.8326 5.16334 30.8854 5.0258C30.9382 4.88827 31.0182 4.76277 31.1205 4.6568C31.2229 4.55083 31.3455 4.46654 31.4811 4.40898C31.6167 4.35142 31.7625 4.32175 31.9099 4.32175C32.0572 4.32175 32.203 4.35142 32.3386 4.40898C32.4742 4.46654 32.5969 4.55083 32.6992 4.6568C32.8015 4.76277 32.8815 4.88827 32.9343 5.0258C32.9871 5.16334 33.0117 5.3101 33.0065 5.45733V26.6187C33.0058 27.4894 32.6596 28.3243 32.0439 28.94C31.4282 29.5557 30.592 29.902 29.7212 29.9027ZM5.49053 25.5013C5.34655 25.5015 5.20396 25.4733 5.0709 25.4183C4.93785 25.3632 4.81696 25.2825 4.71515 25.1807C4.61334 25.0789 4.53262 24.958 4.4776 24.825C4.42259 24.6919 4.39436 24.5493 4.39453 24.4053V3.284C4.39524 2.41325 4.74146 1.57836 5.35717 0.962641C5.97289 0.346925 6.80778 0.000706208 7.67853 0C7.96921 0 8.24798 0.115471 8.45352 0.321011C8.65906 0.526551 8.77453 0.805323 8.77453 1.096C8.77453 1.38668 8.65906 1.66545 8.45352 1.87099C8.24798 2.07653 7.96921 2.192 7.67853 2.192C7.38892 2.192 7.11116 2.30705 6.90637 2.51184C6.70158 2.71663 6.58653 2.99438 6.58653 3.284V24.4053C6.58671 24.5493 6.55848 24.6919 6.50346 24.825C6.44844 24.958 6.36772 25.0789 6.26591 25.1807C6.1641 25.2825 6.04321 25.3632 5.91016 25.4183C5.77711 25.4733 5.63451 25.5015 5.49053 25.5013Z" fill="#E42527" />
            <path d="M36.2387 2.19591H1.096C0.952071 2.19591 0.809552 2.16756 0.676579 2.11248C0.543606 2.0574 0.422784 1.97667 0.321011 1.8749C0.219238 1.77312 0.138507 1.6523 0.0834281 1.51933C0.0283489 1.38635 4.222e-08 1.24384 4.222e-08 1.09991C4.222e-08 0.955978 0.0283489 0.813458 0.0834281 0.680485C0.138507 0.547512 0.219238 0.42669 0.321011 0.324917C0.422784 0.223144 0.543606 0.142413 0.676579 0.0873343C0.809552 0.0322552 0.952071 0.00390625 1.096 0.00390625H36.2387C36.3826 0.00390625 36.5251 0.0322552 36.6581 0.0873343C36.7911 0.142413 36.9119 0.223144 37.0137 0.324917C37.1154 0.42669 37.1962 0.547512 37.2512 0.680485C37.3063 0.813458 37.3347 0.955978 37.3347 1.09991C37.3347 1.24384 37.3063 1.38635 37.2512 1.51933C37.1962 1.6523 37.1154 1.77312 37.0137 1.8749C36.9119 1.97667 36.7911 2.0574 36.6581 2.11248C36.5251 2.16756 36.3826 2.19591 36.2387 2.19591ZM36.2387 29.9106H1.096C0.952071 29.9106 0.809552 29.8822 0.676579 29.8271C0.543606 29.7721 0.422784 29.6913 0.321011 29.5896C0.219238 29.4878 0.138507 29.367 0.083428 29.234C0.0283489 29.101 0 28.9585 0 28.8146C0 28.6706 0.0283489 28.5281 0.083428 28.3952C0.138507 28.2622 0.219238 28.1414 0.321011 28.0396C0.422784 27.9378 0.543606 27.8571 0.676579 27.802C0.809552 27.7469 0.952071 27.7186 1.096 27.7186H36.2387C36.5293 27.7186 36.8081 27.834 37.0137 28.0396C37.2192 28.2451 37.3347 28.5239 37.3347 28.8146C37.3347 29.1053 37.2192 29.384 37.0137 29.5896C36.8081 29.7951 36.5293 29.9106 36.2387 29.9106ZM14.9973 22.3999C14.8044 22.4009 14.6148 22.3503 14.448 22.2532C14.2818 22.1567 14.1438 22.0182 14.0479 21.8516C13.952 21.685 13.9014 21.4961 13.9013 21.3039V8.66924C13.9007 8.47657 13.9509 8.28713 14.0468 8.12007C14.1428 7.953 14.2812 7.81424 14.448 7.71779C14.6148 7.62134 14.8041 7.57062 14.9968 7.57075C15.1895 7.57089 15.3787 7.62188 15.5453 7.71857L26.4933 14.0386C26.6597 14.135 26.7978 14.2735 26.8938 14.4401C26.9898 14.6067 27.0403 14.7956 27.0403 14.9879C27.0403 15.1802 26.9898 15.3691 26.8938 15.5357C26.7978 15.7023 26.6597 15.8408 26.4933 15.9372L15.5453 22.2532C15.3787 22.3506 15.1903 22.4012 14.9973 22.3999ZM16.092 10.5679V19.4079L23.7533 14.9879L16.092 10.5679Z" fill="#E42527" />
          </svg>}
          features={[
            {
              title: "Contextual UI",
              description:
                "Create high-quality presentations using a responsive layout that displays design tools on demand.",
              icon: <Image
                  src={"/revamp/zoho/contextual.png"}
                  height={60}
                  width={60}
                  alt="contextual ui"
                  />
                  ,
            },
            {
              title: "Creative Design Options",
              description:
                "Engage your clients with a wide selection of custom templates and professional slide styles.",
              icon: <Image
                  src={"/revamp/zoho/creative.png"}
                  height={60}
                  width={60}
                  alt="contextual ui"
                  />,
            },
            {
              title: "Video and Animation",
              description:
                "Enrich your slides by adding smooth transition effects, background audio, and corporate video clips.",
              icon: <Image
                  src={"/revamp/zoho/video.png"}
                  height={60}
                  width={60}
                  alt="contextual ui"
                  />,
            },
            {
              title: "Cloud Repository",
              description:
                "Store and share verified presentation templates and company fonts in a single, secure cloud space.",
              icon: <Image
                  src={"/revamp/zoho/cloud.png"}
                  height={60}
                  width={60}
                  alt="contextual ui"
                  />,
            },
            {
              title: "Dynamic Data Displays",
              description:
                "Display complex charts and interactive infographics to keep your audience engaged during meetings.",
              icon:  <Image
                  src={"/revamp/zoho/video.png"}
                  height={60}
                  width={60}
                  alt="contextual ui"
                  />,
            },
          ]}
        />
      </div>

      {/* Floating background icons */}
      {/* <div className="absolute top-10 right-4 md:right-20 w-[24rem] h-[3.5rem] z-20 hidden lg:block">
        <Image
          src="/revamp/zoho/zohoFloating1.svg"
          alt="Floating icon 1"
          fill
          className="object-contain"
        />
      </div>
      <div className="absolute top-[45%] left-4 md:left-10 w-[28rem] h-[4.5rem] z-20 hidden xl:block">
        <Image
          src="/revamp/zoho/zohoFloating2.svg"
          alt="Floating icon 2"
          fill
          className="object-contain"
        />
      </div> */}
      {/* <div className="absolute bottom-[40%] right-4 md:right-10 w-[22rem] h-[4rem] z-20 hidden xl:block">
        <Image
          src="/revamp/zoho/zohoFloating3.svg"
          alt="Floating icon 3"
          fill
          className="object-contain"
        />
      </div>
      <div className="absolute top-20 -left-10 w-[12rem] h-[14rem] z-20 hidden lg:block">
        <Image
          src="/revamp/zoho/zohoFloating2.svg"
          alt="Floating icon 2"
          fill
          className="object-contain"
        />
      </div>
      <div className="absolute top-1/4 -right-10 w-[12rem] h-[14rem] z-20 hidden lg:block">
        <Image
          src="/revamp/zoho/zohoFloating3.svg"
          alt="Floating icon 3"
          fill
          className="object-contain"
        />
      </div> */}

      {/* Standard Full-Bleed Absolute Background Vector Graphic */}
      <div className="absolute bottom-0 left-0 w-full h-[50vh] z-10 pointer-events-none">
        <Image
          src="/revamp/zoho/bgzoho.svg"
          alt="Zoho section background graphic"
          fill
          className="object-cover object-bottom"
        />
      </div>
    </section>
  );
}
