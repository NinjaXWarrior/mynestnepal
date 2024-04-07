import { Bebas_Neue } from "next/font/google";

const bebasnune = Bebas_Neue({
  subsets: ["latin"],
  display: "swap",
  variable: "font-family",
  weight: ["400"],
});

export const bebasnunefont = bebasnune.variable;
