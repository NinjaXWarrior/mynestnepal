// Theme configuration for navbar based on pathname
export const buttonBgColorMap = {
  "/microsoft-partner-in-nepal/": " bg-[#0370C8] ",
  "/google-partner-in-nepal/": " bg-[#0067FF] ",
  "/aws/": "bg-[#FA8432]",
  "/microsoft-office-ltsc/": " bg-linear-to-l from-[#8176F0] via-[#4F87E2] to-[#0078D4] ",
  "/zoom-partner-in-nepal/": "bg-linear-to-r from-[#1A326D]  to-[#045DC3]",
  "/microsoft-defender-in-nepal/": "bg-[#2A446F]",
  "/zoho-bigin/": "bg-white text-[#11474A]!",
  "/microsoft-power-bi-in-nepal/": "bg-linear-to-r from-[#FFAF0F] to-[#FF7605]",
  "/zoho-partner-in-nepal/": " bg-[#0067FF]",
  "/microsoft-azure/": "bg-[#0078D4]",
  default: "bg-linear-to-br from-[#1A326D] to-[#045DC3]"
};

export const secondaryButtonBgColorMap = {

  "/zoom-partner-in-nepal/": " sm:text-white! ",
  "/zoho-bigin/": "sm:text-white!",
  "/zoom/":" sm:text-white! ",
  default: "bg-transparent"
};

export const dropdownBgColorMap = {
  "/aws/": "bg-[#FFF4ED]",
  "/microsoft-office-ltsc/": "bg-linear-to-r from-[#f5f7f4] via-[#fbe6e1] to-[#f0e7f3]",
  "/zoom-partner-in-nepal/": "bg-linear-to-br from-[#0C1B4C] to-[#11235C]",
  "/microsoft-defender-in-nepal/": "bg-[#F0F4F8]",
  "/zoho-bigin/": " bg-linear-to-b from-[#14684E] to-[#103C46] sm:text-white",
  "/microsoft-power-bi-in-nepal/": "bg-[#faf7f2]",
  "/zoho-partner-in-nepal/": "bg-linear-to-b from-[#DDF7F2] to-[#EAF9F5] ",
  "/google-cloud/": "bg-[#EBF1FF]",
  "/zoho-mail/": " bg-linear-to-l from-[#D5DBFD] via-white to-white",
  "/zoom/":"bg-linear-to-r from-[#02143f] via-[#031c55] to-[#02143f]",
  "/": "bg-[#F8F9FA]",
  "/microsoft-defender-in-nepal/": "bg-[#cde1fd]",
  "/microsoft-azure/": " bg-linear-to-r from-[#f4faff] via-[#f4faff] to-[#d9ecf8]! ",
  "/microsoft-copilot-in-nepal/": " bg-[#fff8f3] ",
  "/nord-vpn-in-nepal/": " bg-linear-to-r from-[#010d28] via-[#12223c] to-[#04122e] ",
  "/g-suite/":" bg-[#ebf1ff] ",
  default: "bg-white shadow! "
};

export const dropdownBorderColorMap = {
  "/aws/": "border-t-[#FA8432]",
  "/microsoft-office-ltsc/": "border-t-[#4F87E2]/10",
  "/zoom-partner-in-nepal/": "border-t-0 sm:text-white",
  "/microsoft-defender-in-nepal/": "border-t-gray-100/10 shadow",
  "/zoho-bigin/": "border-b-1 border-t-0! border-[#fff]!",
  "/zoho-partner-in-nepal/": "border-b-1 border-t-0! border-[#fff]!",
  "/microsoft-power-bi-in-nepal/": "border-t-[#FF7605]/10",
  default: "border-t-0 shadow-[0_8px_12px_-4px_rgba(0,0,0,0.15)]! "
};

export const dropdownDescColorMap = {
  "/aws/": "text-left text-[12px] font-normal text-[#C86B2A]",
  "/microsoft-office-ltsc/": "text-left text-[12px] font-normal ",
  "/zoom-partner-in-nepal/": "text-left text-[12px] font-normal text-[#fff]",
  "/microsoft-defender-in-nepal/": "text-left text-[12px] font-normal text-[#2A446F]",
  "/zoho-bigin/": "text-left text-[12px] font-normal text-gray-100",
  "/microsoft-power-bi-in-nepal/": "text-left text-[12px] font-normal ",
  "/zoom/":"text-left text-[12px] font-normal sm:text-white! ",
    "/nord-vpn-in-nepal/": " text-left text-[12px] font-normal sm:text-white! ",

  default: "text-left text-[12px] font-normal text-gray-500"
};

export const dropdownHoverBorderColorMap = {
  "/aws/": "hover:border-[#FA8432]",
  "/microsoft-office-ltsc/": "hover:border-[#4F87E2]",
  "/zoom-partner-in-nepal/": "hover:border-[#045DC3]",
  "/microsoft-defender-in-nepal/": "hover:border-[#2A446F]",
  "/zoho-bigin/": "hover:border-[#14694F]",
  "/microsoft-power-bi-in-nepal/": "hover:border-[#FF7605]",
  "/google-cloud/": "hover:border-[#4285F4]",
  "/nord-vpn-in-nepal/": " lg:text-white! border-gray-100/10 ",
  "/zoom/":" sm:text-white! ",
  default: "hover:border-[#BECAFF]"
};

export const getThemeColors = (pathname) => ({
  buttonBg: buttonBgColorMap[pathname] || buttonBgColorMap.default,
  dropdownBg: dropdownBgColorMap[pathname] || dropdownBgColorMap.default,
  dropdownBorder: dropdownBorderColorMap[pathname] || dropdownBorderColorMap.default,
  dropdownDescColor: dropdownDescColorMap[pathname] || dropdownDescColorMap.default,
  dropdownHoverBorder: dropdownHoverBorderColorMap[pathname] || dropdownHoverBorderColorMap.default,
  secondaryButtonBg: secondaryButtonBgColorMap[pathname] || secondaryButtonBgColorMap.default
});
