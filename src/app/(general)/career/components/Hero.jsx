"use client"

import { useEffect, useState } from "react"
import { motion, stagger, useAnimate } from "framer-motion"
import HoverButton from "@/components/ui/HoverButton"
import Floating, { FloatingElement } from "../../about/components/ParallexFloating"

const images = [
  { url: "https://res.cloudinary.com/dltfmxs9j/image/upload/v1782462378/rfmp0oow5amkmsojrdn9_gtksds.webp",   alt: "Nest Nepal team" },
  { url: "https://res.cloudinary.com/dltfmxs9j/image/upload/v1782462393/wgp04uconwvcoyyetcpz_j97ynf.webp", 
      alt: "Team collaboration" },
  { url: "/revamp/about/three.webp", alt: "Our office" },
  { url: "/revamp/about/four.webp",  alt: "Team member" },
  { url: "https://res.cloudinary.com/dltfmxs9j/image/upload/v1782462378/t1wo5holpkjawylhvij9_dqkcab.webp",  alt: "Team event" },
  { url: "/revamp/about/six.webp",   alt: "Workspace" },
  { url: "/revamp/about/two.webp",   alt: "Team gathering" },
  { url: "/revamp/about/two.webp",   alt: "Office life" },
]

// ─── Static hero — mobile & tablet (no animation, no RAF loop) ───────────────
function StaticHero() {
  return (
    <div className="relative overflow-hidden lg:min-h-[990vh] flex items-center">
      {/* Decorative blobs — paint only, no JS */}
      {/* <div className="pointer-events-none absolute -top-40 -right-40 w-[560px] h-[560px] rounded-full bg-blue-100/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 w-[480px] h-[480px] rounded-full bg-indigo-50/40 blur-3xl" /> */}

      <div className="container relative z-10 grid grid-cols-1 sm:grid-cols-2 items-center gap-10 sm:gap-8 py-2 lg:py-6">

        {/* ── Text column ── */}
        <div className="space-y-5 text-center sm:text-left">
          <span className="inline-block text-xs font-semibold tracking-[0.15em] uppercase text-[#045DC3] bg-blue-50 border border-blue-100 px-4 py-1.5 rounded-full">
            We&apos;re Hiring
          </span>

          <h1 className="">
            Kickstart Your Career
            <br className="hidden md:block"/>
            with Nest Nepal
          </h1>

          <p className="text-slate-500 text-base sm:text-[17px] leading-relaxed max-w-md mx-auto sm:mx-0">
            Join a passionate team building Nepal&apos;s digital future. We value
            growth, collaboration, and the courage to innovate.
          </p>

          <div className="flex flex-wrap gap-3 justify-center sm:justify-start pt-1">
            <HoverButton
              href="#plans"
              aria-label="View open positions at Nest Nepal"
              className="rounded-lg bg-linear-to-br! flex justify-center items-center from-[#1A326D] to-[#045DC3] text-white"
              variant="default"
            >
              View Open Roles
            </HoverButton>
            <button className="bg-[#D4E1FF] text-slate-800 font-medium rounded-full py-3 px-5 text-sm hover:bg-blue-200 transition-colors duration-200">
              About Nest Nepal
            </button>
          </div>
        </div>

        {/* ── Photo column ── */}
        <div>
          {/* Mobile (< sm): 3-col grid with first image spanning 2 cols */}
          <div className="grid grid-cols-3 gap-2 sm:hidden">
            <div className="col-span-2 rounded-2xl overflow-hidden">
              <img
                src={images[0].url} alt={images[0].alt}
                loading="eager" decoding="async"
                className="w-full h-28 object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden">
              <img src={images[1].url} alt={images[1].alt} loading="eager" decoding="async" className="w-full h-28 object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden">
              <img src={images[2].url} alt={images[2].alt} loading="lazy" decoding="async" className="w-full h-24 object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden">
              <img src={images[3].url} alt={images[3].alt} loading="lazy" decoding="async" className="w-full h-24 object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden">
              <img src={images[4].url} alt={images[4].alt} loading="lazy" decoding="async" className="w-full h-24 object-cover" />
            </div>
          </div>

          {/* Tablet (sm–lg): asymmetric mosaic */}
          <div
            className="hidden sm:grid grid-cols-2 gap-3"
            style={{ gridTemplateRows: "repeat(3, 118px)" }}
          >
            {/* Left: tall image spanning 2 rows */}
            <div className="row-span-2 rounded-2xl overflow-hidden">
              <img src={images[0].url} alt={images[0].alt} loading="eager" decoding="async" className="w-full h-full object-cover" />
            </div>
            {/* Right column: 3 stacked */}
            <div className="rounded-2xl overflow-hidden">
              <img src={images[1].url} alt={images[1].alt} loading="eager" decoding="async" className="w-full h-full object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden">
              <img src={images[2].url} alt={images[2].alt} loading="eager" decoding="async" className="w-full h-full object-cover" />
            </div>
            {/* Bottom row: 2 equal */}
            <div className="rounded-2xl overflow-hidden">
              <img src={images[3].url} alt={images[3].alt} loading="lazy" decoding="async" className="w-full h-full object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden">
              <img src={images[4].url} alt={images[4].alt} loading="lazy" decoding="async" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

// ─── Desktop hero — 1024 px+ (framer-motion + parallax floating) ─────────────
function DesktopHero() {
  const [scope, animate] = useAnimate()

  useEffect(() => {
    animate("img", { opacity: [0, 1] }, { duration: 0.5, delay: stagger(0.15) })
  }, [])

  return (
    <div
      ref={scope}
      className="flex w-full h-full min-h-[90vh] justify-center items-center overflow-hidden"
    >
      <motion.div
        className="z-20 text-center space-y-4 flex flex-col items-center"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.88, delay: 1.5 }}
      >
        <h1 className="z-50 max-w-3xl xl:text-[56px]!">
          Kickstart Your Career <br /> with Nest Nepal
        </h1>
        <div className="flex gap-4 items-center">
          <HoverButton
            href="#plans"
            aria-label="View available positions"
            className="rounded-lg bg-linear-to-br! from-[#1A326D] to-[#045DC3] text-white"
            variant="default"
          >
            View Plans
          </HoverButton>
          <button className="w-fit z-50 hover:scale-110 transition-transform bg-[#D4E1FF] text-black rounded-full py-3 px-4 cursor-pointer">
            About Nest Nepal
          </button>
        </div>
      </motion.div>

      <Floating sensitivity={-1} className="overflow-hidden pointer-events-none">
        <FloatingElement depth={0.5} className="top-[20%] left-[11%]">
          <motion.img initial={{ opacity: 0 }} src={images[0].url} alt={images[0].alt}
            className="w-44 h-44 object-cover hover:scale-105 duration-200 cursor-pointer transition-transform rounded-lg" />
        </FloatingElement>
        <FloatingElement depth={1} className="top-[18%] left-[32%]">
          <motion.img initial={{ opacity: 0 }} src={images[1].url} alt={images[1].alt}
            className="w-55 h-35 object-cover hover:scale-105 duration-200 cursor-pointer transition-transform rounded-lg" />
        </FloatingElement>
        <FloatingElement depth={2} className="top-[20%] left-[53%]">
          <motion.img initial={{ opacity: 0 }} src={images[2].url} alt={images[2].alt}
            className="w-40 h-52 object-cover hover:scale-105 duration-200 cursor-pointer transition-transform rounded-lg" />
        </FloatingElement>
        <FloatingElement depth={1} className="top-[35%] left-[83%]">
          <motion.img initial={{ opacity: 0 }} src={images[3].url} alt={images[3].alt}
            className="w-45 h-52 object-cover hover:scale-105 duration-200 cursor-pointer transition-transform rounded-lg" />
        </FloatingElement>
        <FloatingElement depth={1} className="top-[50%] left-[15%]">
          <motion.img initial={{ opacity: 0 }} src={images[4].url} alt={images[4].alt}
            className="w-36 h-36 object-cover hover:scale-105 duration-200 cursor-pointer transition-transform rounded-lg" />
        </FloatingElement>
        <FloatingElement depth={2} className="top-[70%] left-[77%]">
          <motion.img initial={{ opacity: 0 }} src={images[7].url} alt={images[7].alt}
            className="w-36 h-48 object-cover hover:scale-105 duration-200 cursor-pointer transition-transform rounded-lg" />
        </FloatingElement>
        <FloatingElement depth={4} className="top-[73%] left-[30%]">
          <motion.img initial={{ opacity: 0 }} src={images[5].url} alt={images[5].alt}
            className="w-40 h-full object-cover hover:scale-105 duration-200 cursor-pointer transition-transform rounded-lg" />
        </FloatingElement>
        <FloatingElement depth={1} className="top-[80%] left-[50%]">
          <motion.img initial={{ opacity: 0 }} src={images[6].url} alt={images[6].alt}
            className="w-32 h-32 object-cover hover:scale-105 duration-200 cursor-pointer transition-transform rounded-lg" />
        </FloatingElement>
      </Floating>
    </div>
  )
}

// ─── Root export ─────────────────────────────────────────────────────────────
export default function Preview() {
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)")
    setIsDesktop(mql.matches)
    const handler = (e) => setIsDesktop(e.matches)
    mql.addEventListener("change", handler)
    return () => mql.removeEventListener("change", handler)
  }, [])

  return isDesktop ? <DesktopHero /> : <StaticHero />
}
