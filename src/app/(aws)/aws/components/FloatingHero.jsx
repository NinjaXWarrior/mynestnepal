import * as React from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { cn } from '@/lib/utils';
import Button from '@/components/reusables/Button';
import Image from 'next/image';
import Modal from "@/components/reusables/Modal";
import HoverButton from '@/components/ui/HoverButton';

// Safe hook to find out if screen is running full desktop width (lg) or tablet width (md)
const useIsLargeScreen = () => {
  const [isLarge, setIsLarge] = React.useState(true);

  React.useEffect(() => {
    const handleResize = () => {
      setIsLarge(window.innerWidth >= 1024); // 1024px is Tailwind's lg breakpoint
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return isLarge;
};

const Icon = ({ mouseX, mouseY, iconData, index }) => {
  const ref = React.useRef(null);
  const isLargeScreen = useIsLargeScreen();

  // Extract the sizes safely out of the custom object sent from NewHero
  const sizes = iconData.size || { md: 70, lg: 80 };
  const resolvedWidthHeight = isLargeScreen ? sizes.lg : sizes.md;

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  React.useEffect(() => {
    const handleMouseMove = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        const distance = Math.sqrt(
          Math.pow(mouseX.current - (rect.left + rect.width / 2), 2) +
          Math.pow(mouseY.current - (rect.top + rect.height / 2), 2)
        );

        if (distance < 150) {
          const angle = Math.atan2(
            mouseY.current - (rect.top + rect.height / 2),
            mouseX.current - (rect.left + rect.width / 2)
          );
          const force = (1 - distance / 150) * 50;
          x.set(-Math.cos(angle) * force);
          y.set(-Math.sin(angle) * force);
        } else {
          x.set(0);
          y.set(0);
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [x, y, mouseX, mouseY]);

  return (
    <motion.div
      ref={ref}
      key={iconData.id}
      style={{
        x: springX,
        y: springY,
      }}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        delay: index * 0.08,
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn('absolute', iconData.className)}
    >
      <motion.div
        className="flex items-center justify-center"
        animate={{
          y: [0, -8, 0, 8, 0],
          x: [0, 6, 0, -6, 0],
          rotate: [0, 5, 0, -5, 0],
        }}
        transition={{
          duration: 5 + Math.random() * 5,
          repeat: Infinity,
          repeatType: 'mirror',
          ease: 'easeInOut',
        }}
      >
        <Image
          src={iconData.icon}
          alt={`icon-${iconData.id}`}
          width={resolvedWidthHeight} // Fed straight into raw attribute properties!
          height={resolvedWidthHeight}
          className="object-contain"
        />
      </motion.div>
    </motion.div>
  );
};

const FloatingIconsHero = React.forwardRef(({ className, title, subtitle, ctaText, ctaHref, icons, ...props }, ref) => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState("default");
  const mouseX = React.useRef(0);
  const mouseY = React.useRef(0);

  const handleMouseMove = (event) => {
    mouseX.current = event.clientX;
    mouseY.current = event.clientY;
  };

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <section
        ref={ref}
        onMouseMove={handleMouseMove}
        className={cn(
          'relative w-full max-w-full overflow-x-hidden pt-5 md:py-0 md:min-h-[90vh] flex items-start md:items-center justify-start md:justify-center bg-background',
          className
        )}
        {...props}
      >
        <div className="absolute inset-0 w-full h-full pointer-events-none">
          {icons.map((iconData, index) => (
            <Icon
              key={iconData.id}
              mouseX={mouseX}
              mouseY={mouseY}
              iconData={iconData}
              index={index}
            />
          ))}
        </div>

        <div className="relative w-full container z-10 text-left md:text-center px-4 mx-auto">
          <span className="relative mb-4 px-2 rounded-full py-1 z-10 w-fit bg-[#F18C463B]! md:mx-auto text-sm">
            AWS in Nepal
          </span>
          <h1 className="max-w-5xl xl:leading-18! mx-auto xl:text-[60px]!">
            {title}
          </h1>
          <p className="mt-6 max-w-xl md:mx-auto text-base xl:text-lg text-muted-foreground">
            {subtitle}
          </p>

          <div className="flex flex-wrap gap-3 md:gap-4 items-center justify-start md:justify-center mb-5 mt-10">
            <HoverButton
              href="#services"
              className="inline-flex items-center justify-center font-medium text-sm md:text-base px-4 py-2 md:px-5 md:py-2.5 rounded-md aws-btn"
            >
              Check Details
            </HoverButton>

            <HoverButton
              type="button"
              variant="outline"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center justify-center font-medium text-sm md:text-base gap-1.5 md:gap-2 px-4 py-2 md:px-5 md:py-2.5 rounded-md border border-[#202020]"
            >
              <span className="flex items-center gap-2">
                Get a Quotation
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-move-up-right w-3.5 h-3.5 md:w-4 md:h-4"
                >
                  <path d="M13 5H19V11" />
                  <path d="M19 5L5 19" />
                </svg>
              </span>
            </HoverButton>
          </div>
        </div>
      </section>
    </>
  );
});

FloatingIconsHero.displayName = 'FloatingIconsHero';

export { FloatingIconsHero };