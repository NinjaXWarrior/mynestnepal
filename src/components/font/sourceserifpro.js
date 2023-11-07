import localFont from 'next/font/local'

const sourceserifpro = localFont({
  src: [
    {
      path: "./sourceserifpro/normal.woff2",
      weight: "300",
    },
    {
      path: "./sourceserifpro/medium.woff2",
      weight: "500",
    },
    {
      path: "./sourceserifpro/bold.woff2",
      weight: "700",
    },
    {
      path: "./sourceserifpro/heavy.woff2",
      weight: "900",
    },
  ],
});

export const sourceserifprofont = sourceserifpro.className;
