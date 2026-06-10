// Theme configuration for navbar based on pathname
export const buttonBgColorMap = {
  "/aws/": "bg-[#FA8432]",
  "/microsoft-office-ltsc/": " bg-linear-to-l from-[#8176F0] via-[#4F87E2] to-[#0078D4] ",
  "/zoom-partner-in-nepal/": "bg-linear-to-r from-[#1A326D]  to-[#045DC3]",
  "/microsoft-defender-in-nepal/": "bg-[#2A446F]",
  "/zoho-bigin/": "bg-white text-[#11474A]!",
  "/microsoft-power-bi-in-nepal/": "bg-gradient-to-r from-[#FFAF0F] to-[#FF7605]",
  default: "bg-gradient-to-br from-[#1A326D] to-[#045DC3]"
};

export const secondaryButtonBgColorMap = {
  "/aws/": "bg-[#FFF4ED]",
  "/microsoft-office-ltsc/": "bg-gradient-to-br from-[#F0EDFF] via-[#EDF5FF] to-[#E6F2FF]",
  "/zoom-partner-in-nepal/": "bg-gradient-to-br from-[#0C1B4C] to-[#11235C]",
  "/microsoft-defender-in-nepal/": "bg-[#F0F4F8]",
  "/zoho-bigin/": " bg-gradient-to-b from-[#14684E] to-[#103C46] text-white",
  "/microsoft-power-bi-in-nepal/": "bg-gradient-to-br from-[#FFF9E6] to-[#FFE6CC]",
    "/zoho-partner-in-nepal/": "bg-gradient-to-b from-[#DDF7F2] to-[#EAF9F5] ",
  "/google-cloud/": "bg-[#EBF1FF]! rounded-full! ",

  default: "bg-[#D4E1FF]"
};

export const dropdownBgColorMap = {
  "/aws/": "bg-[#FFF4ED]",
  "/microsoft-office-ltsc/": "bg-gradient-to-br from-[#F0EDFF] via-[#EDF5FF] to-[#E6F2FF]",
  "/zoom-partner-in-nepal/": "bg-gradient-to-br from-[#0C1B4C] to-[#11235C]",
  "/microsoft-defender-in-nepal/": "bg-[#F0F4F8]",
  "/zoho-bigin/": " bg-gradient-to-b from-[#14684E] to-[#103C46] text-white",
  "/microsoft-power-bi-in-nepal/": "bg-gradient-to-br from-[#FFF9E6] to-[#FFE6CC]",
    "/zoho-partner-in-nepal/": "bg-gradient-to-b from-[#DDF7F2] to-[#EAF9F5] ",
  "/google-cloud/": "bg-[#EBF1FF]",

  default: "bg-white"
};

export const dropdownBorderColorMap = {
  "/aws/": "border-t-[#FA8432]",
  "/microsoft-office-ltsc/": "border-t-[#4F87E2]",
  "/zoom-partner-in-nepal/": "border-t-0 text-white",
  "/microsoft-defender-in-nepal/": "border-t-[#2A446F]",
  "/zoho-bigin/": "border-b-1 border-t-0! border-[#fff]!",
  "/zoho-partner-in-nepal/": "border-b-1 border-t-0! border-[#fff]!",
  "/microsoft-power-bi-in-nepal/": "border-t-[#FF7605]",
  default: "border-t-[#dcdcdc]"
};

export const dropdownDescColorMap = {
  "/aws/": "text-left text-[12px] font-[400] text-[#C86B2A]",
  "/microsoft-office-ltsc/": "text-left text-[12px] font-[400] text-[#4F87E2]",
  "/zoom-partner-in-nepal/": "text-left text-[12px] font-[400] text-[#fff]",
  "/microsoft-defender-in-nepal/": "text-left text-[12px] font-[400] text-[#2A446F]",
  "/zoho-bigin/": "text-left text-[12px] font-[400] text-gray-100",
  "/microsoft-power-bi-in-nepal/": "text-left text-[12px] font-[400] text-[#CC5E04]",
  default: "text-left text-[12px] font-[400] text-gray-500"
};

export const dropdownHoverBorderColorMap = {
  "/aws/": "hover:border-[#FA8432]",
  "/microsoft-office-ltsc/": "hover:border-[#4F87E2]",
  "/zoom-partner-in-nepal/": "hover:border-[#045DC3]",
  "/microsoft-defender-in-nepal/": "hover:border-[#2A446F]",
  "/zoho-bigin/": "hover:border-[#14694F]",
  "/microsoft-power-bi-in-nepal/": "hover:border-[#FF7605]",
  "/google-cloud/": "hover:border-[#4285F4]",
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
