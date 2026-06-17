import * as React from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { cn } from '@/lib/utils';
import Button from '@/components/reusables/Button';
import Image from 'next/image';
import Modal from "@/components/reusables/Modal";

// A single icon component with its own motion logic
const Icon = ({
  mouseX,
  mouseY,
  iconData,
  index,
}) => {
  const ref = React.useRef(null);

  // Motion values for the icon's position, with spring physics for smooth movement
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

        // If the cursor is close enough, repel the icon
        if (distance < 150) {
          const angle = Math.atan2(
            mouseY.current - (rect.top + rect.height / 2),
            mouseX.current - (rect.left + rect.width / 2)
          );
          // The closer the cursor, the stronger the repulsion
          const force = (1 - distance / 150) * 50;
          x.set(-Math.cos(angle) * force);
          y.set(-Math.sin(angle) * force);
        } else {
          // Return to original position when cursor is away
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
      {/* Inner wrapper for the continuous floating animation */}
      <motion.div
        className="flex items-center justify-center "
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
        {/* {JSON.stringify(iconData.icon)} */}
        <Image
          src={iconData.icon}
          alt={iconData.icon}
          width={120}
          height={100}
          className=" "
        />
      </motion.div>
    </motion.div>
  );
};

const FloatingIconsHero = React.forwardRef(({ className, title, subtitle, ctaText, ctaHref, icons, ...props }, ref) => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState("default");
  // Refs to track the raw mouse position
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
          'relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden bg-background',
          className
        )}
        {...props}
      >
        {/* Container for the background floating icons */}
        <div className="absolute inset-0 w-full h-full">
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
        <div className="relative z-10 text-center px-4">

          <>
            <span className="badge-365 relative mb-4 z-10 w-fit bg-white!  mx-auto">Office LTSC 2024 in Nepal</span>
          </>
          <h1 className=" max-w-5xl xl:leading-18! mx-auto xl:text-[60px]!">
            {title}
          </h1>
          <p className="mt-6 max-w-xl mx-auto text-lg xl:text-xl text-muted-foreground">
            {subtitle}
          </p>
          <div className="mt-10 flex gap-4 items-center justify-center">
            <Button
              href="#plans"
              className="px-8 py-3 text-base font-semibold lts-btn text-white">
              View Plans
            </Button>

            <Button
              onClick={() => setIsModalOpen(true)}
              className="px-8 py-3 flex gap-2 items-center w-fit border text-base font-semibold">
              Get Quotation
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M7.58594 2.91602H11.0859V6.41602" stroke="#202020" stroke-width="1.16667" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M11.0807 2.91602L2.91406 11.0827" stroke="#202020" stroke-width="1.16667" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
});

FloatingIconsHero.displayName = 'FloatingIconsHero';

export { FloatingIconsHero };
