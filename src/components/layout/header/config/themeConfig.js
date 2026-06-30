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
  default: "bg-white shadow! "
};

export const dropdownBorderColorMap = {
  default: "border-t-0 shadow-[0_8px_12px_-4px_rgba(0,0,0,0.15)]! "
};

export const dropdownDescColorMap = {
  default: "text-left text-[12px] font-normal text-gray-500"
};

export const dropdownHoverBorderColorMap = {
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
