export default function HeroBlurBg({ color = "#045DC3", leftOpacity = 0.3, rightOpacity = 0.3 }) {
  return (
    <div className="absolute pointer-events-none left-0 right-0 bottom-0 top-0 max-w-screen">
      <div className="h-full w-full hidden md:block relative">
        <div
          className="absolute h-70 w-80 min-[1800px]:h-80! blur-[500px]! min-[1800px]:w-70! left-[-0%] top-1/2 translate-y-[-40%]"
          style={{ backgroundColor: color, opacity: leftOpacity }}
        />
        <div
          className="absolute h-50 w-80 min-[1800px]:h-80! blur-[500px]! min-[1800px]:w-70! right-[-10%] translate-y-[-60%] top-1/2 translate-x-[-50%]"
          style={{ backgroundColor: color, opacity: rightOpacity }}
        />
      </div>
    </div>
  );
}
