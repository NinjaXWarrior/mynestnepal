# Bugfix Requirements Document

## Introduction

The EmailSolutions component (`/home/surendra-sir/work/nest-nepal/src/components/home/Solutions.jsx`) displays a timeline of email solutions with a sticky laptop frame showing solution images. As users scroll through content sections, images should smoothly transition in the laptop screen using clipPath animations synchronized with scroll position. Currently, the component suffers from three critical animation issues: multiple images animating simultaneously during section transitions, glitching/flickering due to overlapping unsynchronized clipPath animations, and missing scroll scrubbing (animations use fixed durations instead of being tied to scroll position).

The root cause is the use of `ScrollTrigger.create()` with callback-based animations (`onEnter`/`onLeaveBack`) that trigger separate `gsap.to()` calls with fixed durations. These animations aren't scrubbed to scroll position and lack a single source of truth for image visibility at any given scroll position. Additionally, a loop that hides all previous images on section enter (`for (let i = 0; i < index; i++)`) causes unnecessary multiple simultaneous animations.

## Bug Analysis

### Current Behavior (Defect)

1.1 WHEN a user scrolls into a new section (e.g., section index 2), THEN the system triggers multiple simultaneous clipPath animations by iterating through all previous images (index 0 and 1) in a loop, causing multiple images to slide out at once

1.2 WHEN clipPath animations execute during scroll transitions, THEN the system experiences glitching/flickering because independent `gsap.to()` animations with fixed durations (`duration: 0.8`) overlap without proper synchronization

1.3 WHEN a user scrolls through sections at varying speeds, THEN image transitions play on a fixed 0.8-second timeline independent of scroll position, causing animations to feel disconnected from user input (not scrubbed)

1.4 WHEN ScrollTrigger callbacks (`onEnter`, `onLeaveBack`) fire, THEN the system creates new independent GSAP animations that aren't tied to the scroll progress, resulting in timing mismatches and visual inconsistencies

1.5 WHEN the component initializes, THEN the first image (index 0) animates from hidden to visible using a duration-based animation instead of being immediately visible

### Expected Behavior (Correct)

2.1 WHEN a user scrolls into a new section, THEN the system SHALL animate only two images: hide the currently visible image and reveal the new section's image, without triggering animations on other images

2.2 WHEN clipPath animations execute during scroll transitions, THEN the system SHALL provide smooth, jank-free transitions with properly synchronized animations that don't glitch or flicker

2.3 WHEN a user scrolls through sections at any speed, THEN image transitions SHALL be scrubbed (tied to scroll position using `scrub: true` or numeric value like `scrub: 1`) so the clipPath animation progresses precisely with scroll position

2.4 WHEN ScrollTrigger manages image transitions, THEN the system SHALL use scroll-scrubbed animations that directly control clipPath based on scroll progress, eliminating callback-based independent animations

2.5 WHEN the component initializes, THEN the first image (index 0) SHALL be immediately visible with `clipPath: "inset(0% 0% 0% 0%)"` without any animation delay

### Unchanged Behavior (Regression Prevention)

3.1 WHEN images are stacked in the laptop frame, THEN the system SHALL CONTINUE TO use absolute positioning with z-index layering to maintain the stacking order

3.2 WHEN sections are scrolled, THEN the system SHALL CONTINUE TO trigger ScrollTrigger at `start: "top 65%"` and `end: "bottom 65%"` viewport positions

3.3 WHEN images transition, THEN the system SHALL CONTINUE TO use clipPath with `inset()` values, specifically `inset(100% 0% 0% 0%)` for hidden-from-top and `inset(0% 0% 100% 0%)` for hidden-from-bottom states

3.4 WHEN images are revealed, THEN the system SHALL CONTINUE TO use `clipPath: "inset(0% 0% 0% 0%)"` for the fully visible state

3.5 WHEN the component renders on mobile devices, THEN the system SHALL CONTINUE TO show static images below each section (not using the laptop frame animation)

3.6 WHEN the laptop frame renders on desktop, THEN the system SHALL CONTINUE TO remain sticky at `top-20` position during scroll

3.7 WHEN ScrollTriggers are cleaned up, THEN the system SHALL CONTINUE TO kill all triggers in the useEffect cleanup function to prevent memory leaks
