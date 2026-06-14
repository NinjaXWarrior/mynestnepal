"use client";
import { useCallback, useEffect, useState, useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { cn } from "@/lib/utils";

const VerticalCarousel = ({ items = [], className = "" }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  
  // Create autoplay plugin instance with useRef to maintain reference
  const autoplay = useRef(
    Autoplay({
      delay: 2000,
      stopOnInteraction: false,
      stopOnMouseEnter: false,
      playOnInit: true,
    })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      axis: "y",
      loop: true,
      align: "center",
      slidesToScroll: 1,
      skipSnaps: false,
      dragFree: false,
      containScroll: false,
      watchDrag: false, // Disable drag for smoother autoplay
      duration: 20, // Faster transition to reduce visual glitches
    },
    [autoplay.current]
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);

    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  // Triple the items to create seamless infinite loop
  const displayItems = [...items, ...items, ...items];

  // Get scale and opacity based on distance from center index
  const getSlideStyle = (index) => {
    // Calculate distance from selected (center) index
    // Handle circular distance for looping carousel
    const totalSlides = displayItems.length;
    let distance = Math.abs(index - selectedIndex);
    
    // Wrap around distance for circular carousel
    if (distance > totalSlides / 2) {
      distance = totalSlides - distance;
    }
    
    // Define scale values for different positions
    const centerScale = 1.25;      // Center card - biggest (25% larger)
    const adjacent1Scale = 1;      // 1 card away from center
    const adjacent2Scale = 0.8;    // 2 cards away from center (slightly smaller)
    const edgeScale = 0.7;         // 3+ cards away from center (smallest)
    
    let scale, opacity, marginTop;
    
    if (distance === 0) {
      // Center card
      scale = centerScale;
      opacity = 1;
      marginTop = '0rem';
    } else if (distance === 1) {
      // One card above or below center
      scale = adjacent1Scale;
      opacity = 0.9;
      marginTop = '0rem';
    } else if (distance === 2) {
      // Two cards away from center
      scale = adjacent2Scale;
      opacity = 0.7;
      // First card gets positive margin, last card gets negative margin
      marginTop = index < selectedIndex ? '1rem' : '-1rem';
    } else {
      // Three or more cards away from center
      scale = edgeScale;
      opacity = 0.5;
      marginTop = '0rem';
    }
    
    return { scale, opacity, marginTop };
  };

  return (
    <div className={cn("embla-vertical relative w-full", className)}>
      <div className="embla-vertical__viewport overflow-y-hidden w-full h-full" ref={emblaRef}>
        <div className="embla-vertical__container flex flex-col h-full">
          {displayItems.map((item, index) => {
            const style = getSlideStyle(index);
            
            return (
              <div
                key={index}
                className="embla-vertical__slide shrink-0 flex items-center justify-center"
                style={{
                  height: "20%",
                }}
              >
                <div
                  className={cn(
                    "bg-[#F4F9FF] text-[#045DC3] px-2 sm:px-4 py-1 sm:py-2 rounded-[10px] text-[10px] sm:text-base xl:text-[18px] whitespace-nowrap shadow-sm transition-all duration-300 ease-out flex items-center gap-2 will-change-transform"
                  )}
                  style={{
                    transform: `scale(${style.scale})`,
                    opacity: style.opacity,
                    transformOrigin: 'center',
                    marginTop: style.marginTop || '0rem',
                  }}
                >
                  {typeof item === 'object' && item?.icon && item?.text ? (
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
