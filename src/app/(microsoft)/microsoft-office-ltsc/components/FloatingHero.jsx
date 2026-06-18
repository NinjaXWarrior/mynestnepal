import * as React from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import Modal from "@/components/reusables/Modal";
import HoverButton from '@/components/ui/HoverButton';

// A single icon component with its own motion logic
const Icon = ({
  mouseX,
  mouseY,
  iconData,
  index,
}) => {
  const ref = React.useRef(null);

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
          alt={iconData.icon}
          width={120}
          height={100}
          className="w-0 md:w-20 lg:w-28 2xl:w-32 h-auto object-contain max-w-80"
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
      {/* FIX 1: Added overflow-x-hidden and max-w-full to guarantee no page stretching */}
      <section
        ref={ref}
        onMouseMove={handleMouseMove}
        className={cn(
          'relative w-full max-w-full overflow-x-hidden pt-10 md:py-0 md:min-h-[90vh] flex items-start md:items-center justify-start md:justify-center bg-background',
          className
        )}
        {...props}
      >
        {/* FIX 2: Isolated the icon container using absolute clipping boxes, pointer isolation, and hidden fields */}
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none select-none z-0">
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

        {/* Container for the foreground content */}
        {/* FIX 3: Cleaned up structural boundaries using w-full and a safer max-w configuration to play nice with container scaling */}
        <div className="relative w-full container z-10 text-left md:text-center px-4 mx-auto">
          <div>
            <span className="badge-365 relative mb-4 z-10 w-fit bg-white! md:mx-auto text-sm">Office LTSC 2024 in Nepal</span>
          </div>
          <h1 className="max-w-5xl xl:leading-18! md:mx-auto xl:text-[60px]!">
            {title}
          </h1>
          <p className="mt-6 max-w-xl md:mx-auto text-base xl:text-xl text-muted-foreground">
            {subtitle}
          </p>

          <div className="flex flex-wrap gap-3 md:gap-4 items-center justify-start md:justify-center mb-5 mt-10">
            <HoverButton
              href="#plans"
              className="inline-flex items-center justify-center font-semibold text-sm md:text-base px-4 py-2 md:px-5 md:py-2.5 rounded-md bg-gradient-to-t from-[#8176F0] to-[#0078D4]"
            >
              View Plans
            </HoverButton>

            <HoverButton
              type="button"
              variant="outline"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center justify-center font-semibold text-sm md:text-base gap-1.5 md:gap-2 px-4 py-2 md:px-5 md:py-2.5 rounded-md border border-[#202020]"
            >
              <span className="flex items-center gap-2">
                Get Quotation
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