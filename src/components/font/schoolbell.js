import { Schoolbell } from "next/font/google";

const schoolbell = Schoolbell({
  subsets: ["latin"],
  display: 'swap',
  variable: 'font-family',
  weight: ["400"],
});

export const schoolbellFont = schoolbell.variable;
