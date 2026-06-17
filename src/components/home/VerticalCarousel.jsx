"use client";
import { useCallback, useEffect, useState, useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { cn } from "@/lib/utils";

const VerticalCarousel = ({ items = [], className = "" }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isReady, setIsReady] = useState(false);

  // Autoplay plugin – start stopped, we’ll manually play after initial alignment
  const autoplay = useRef(
    Autoplay({
      delay: 2000,
      stopOnInteraction: false,
      stopOnMouseEnter: false,
      playOnInit: false, // IMPORTANT: do not start immediately
    })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      axis: "y",
      loop: false, // ← changed from true to false
      align: "center",
      slidesToScroll: 1,
      skipSnaps: false,
      dragFree: false,
      containScroll: false,
      watchDrag: false,
      duration: 20,
    },
    [autoplay.current]
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    let newIndex = emblaApi.selectedScrollSnap();

    // Keep the carousel inside the middle copy by jumping when needed
    const total = items.length;
    if (newIndex >= 2 * total) {
      // Jump back to the corresponding slide in the middle copy
      newIndex = newIndex % total + total;
      emblaApi.scrollTo(newIndex, false);
      return; // don’t update state yet – the scrollTo will fire a new select event
    } else if (newIndex < total) {
      // Jump forward to the middle copy
      newIndex = newIndex + total;
      emblaApi.scrollTo(newIndex, false);
      return;
    }

    setSelectedIndex(newIndex);
  }, [emblaApi, items.length]);

  useEffect(() => {
    if (!emblaApi) return;

    // Initial alignment – go to the first slide of the middle copy
    emblaApi.scrollTo(items.length, false);
    setIsReady(true);
    autoplay.current.play(); // now it’s safe to start autoplay

    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);

    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, items.length, onSelect]);

  // Triple the items to create the visual buffer for infinite looping
  const displayItems = [...items, ...items, ...items];

  const getSlideStyle = (index) => {
    // Simple absolute distance – the carousel never goes outside the middle region
    const distance = Math.abs(index - selectedIndex);

    let scale, opacity, marginTop;
    if (distance === 0) {
      scale = 1.25;
      opacity = 1;
      marginTop = "0rem";
    } else if (distance === 1) {
      scale = 1;
      opacity = 0.9;
      marginTop = "0rem";
    } else if (distance === 2) {
      scale = 0.8;
      opacity = 0.7;
      // Slide above center gets positive margin, below gets negative
      marginTop = index < selectedIndex ? "1rem" : "-1rem";
    } else {
      scale = 0.7;
      opacity = 0.5;
      marginTop = "0rem";
    }

    return { scale, opacity, marginTop };
  };

  if (!items.length) return null;

  return (
    <div className={cn("embla-vertical relative w-full", className)}>
      <div
        className="embla-vertical__viewport overflow-y-hidden w-full h-full"
        ref={emblaRef}
        style={{ opacity: isReady ? 1 : 0, transition: "opacity 0.15s" }}
      >
        <div className="embla-vertical__container flex flex-col h-full">
          {displayItems.map((item, index) => {
            const style = getSlideStyle(index);
            return (
              <div
                key={index}
                className="embla-vertical__slide shrink-0 flex items-center justify-center"
                style={{ height: "20%" }}
              >
                <div
                  className={cn(
                    "bg-[#F4F9FF] text-[#045DC3] px-2 sm:px-4 py-1 sm:py-2 rounded-[10px] text-[10px] sm:text-base xl:text-[18px] whitespace-nowrap shadow-sm transition-all duration-300 ease-out flex items-center gap-2 will-change-transform"
                  )}
                  style={{
                    transform: `scale(${style.scale})`,
                    opacity: style.opacity,
                    transformOrigin: "center",
                    marginTop: style.marginTop || "0rem",
                  }}
                >
                  {typeof item === "object" && item?.icon && item?.text ? (
                    <>
                      <span className="shrink-0">{item.icon}</span>
                      <span>{item.text}</span>
                    </>
                  ) : (
                    <span>{item}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        .embla-vertical {
          position: relative;
        }
        .embla-vertical__viewport {
          overflow: hidden;
        }
        .embla-vertical__container {
          display: flex;
          flex-direction: column;
          touch-action: pan-y pinch-zoom;
        }
        .embla-vertical__slide {
          position: relative;
          flex: 0 0 auto;
        }
      `}</style>
    </div>
  );
};

export default VerticalCarousel;