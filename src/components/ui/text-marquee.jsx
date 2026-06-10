// component.tsx
'use client';
import { useRef, useEffect, forwardRef, memo, useMemo, useCallback } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  useAnimationFrame,
  useMotionValue,
} from 'framer-motion';
import { wrap } from '@/lib/motion-utils';
import { cn } from '@/lib/utils';


const Component = memo(forwardRef(({
  children,
  baseVelocity = -5,
  className,
  scrollDependent = false,
  delay = 0,
}, ref) => {
  const baseX = useMotionValue(0);
  const directionFactor = useRef(1);
  const hasStarted = useRef(false);
  
  // Memoize scroll setup to prevent recreation
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  
  // Memoize spring configuration
  const springConfig = useMemo(() => ({
    damping: 100,
    stiffness: 400,
    mass: 1,
    restDelta: 0.001,
  }), []);
  
  const smoothVelocity = useSpring(scrollVelocity, springConfig);
  
  // Memoize velocity transform config
  const velocityTransformConfig = useMemo(() => ({
    clamp: false,
  }), []);
  
  const velocityFactor = useTransform(
    smoothVelocity, 
    [0, 1000], 
    [0, 2], 
    velocityTransformConfig
  );

  // Memoize the wrap transform function
  const wrapTransform = useCallback((v) => `${wrap(-20, -45, v)}%`, []);
  const x = useTransform(baseX, wrapTransform);

  // Start animation after delay
  useEffect(() => {
    if (delay === 0) {
      hasStarted.current = true;
      return;
    }

    const timer = setTimeout(() => {
      hasStarted.current = true;
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  // Memoize animation frame callback for better performance
  const animate = useCallback((_t, delta) => {
    if (!hasStarted.current) return;

    // Cap delta to prevent jumps on tab switch/lag
    const cappedDelta = Math.min(delta, 50);
    
    // Base movement
    let moveBy = directionFactor.current * baseVelocity * (cappedDelta / 1000);
    
    if (scrollDependent) {
      const currentScrollFactor = velocityFactor.get();
      
      // Only update direction if there's significant scroll velocity
      if (Math.abs(currentScrollFactor) > 0.1) {
        directionFactor.current = currentScrollFactor < 0 ? -1 : 1;
      }
      
      // Apply scroll factor smoothly
      moveBy += directionFactor.current * moveBy * currentScrollFactor;
    }

    // Use direct set for better performance
    baseX.set(baseX.get() + moveBy);
  }, [baseVelocity, scrollDependent, velocityFactor, baseX]);

  useAnimationFrame(animate);

  // Memoize class names
  const spanClassName = useMemo(
    () => cn('block text-lg uppercase tracking-wider! font-[500]!', className),
    [className]
  );

  // Memoize motion style object
  const motionStyle = useMemo(() => ({
    x,
    willChange: 'transform',
  }), [x]);

  // Memoize repeated content to avoid recreation
  const marqueeContent = useMemo(() => (
    <>
      <span className={spanClassName}>{children}</span>
      <span className={spanClassName}>{children}</span>
      <span className={spanClassName}>{children}</span>
      <span className={spanClassName}>{children}</span>
      <span className={spanClassName}>{children}</span>
      <span className={spanClassName}>{children}</span>
    </>
  ), [children, spanClassName]);

  return (
    <div ref={ref} className='overflow-hidden whitespace-nowrap flex flex-nowrap'>
      <motion.div
        className='flex whitespace-nowrap gap-10 flex-nowrap'
        style={motionStyle}
      >
        {marqueeContent}
      </motion.div>
    </div>
  );
}));

Component.displayName = 'TextMarquee';

export default Component;