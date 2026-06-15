# Implementation Plan: NewTailoredSolutions Bugfix

## Overview

This implementation plan addresses four critical bugs in the NewTailoredSolutions component:
1. GSAP animation initialization issues (viewport threshold and context management)
2. Content overflow from adjacent sections
3. Non-functional View All button
4. Incomplete responsive behavior (animations not reinitializing on viewport expansion)

All fixes will be applied to `/home/surendra-sir/work/nest-nepal/src/components/home/NewTailoredSolutions.jsx` and follow the component's existing React/Next.js patterns using GSAP ScrollTrigger.

## Tasks

- [x] 1. Fix GSAP animation initialization and viewport check
  - Change viewport width check from `<= 1024` to `<= 1000` pixels
  - Remove the toast notification on viewport check (not needed for production)
  - Store GSAP context in a ref (`gsapContextRef`) for later access in toggle and resize handlers
  - Add null checks for refs before creating animations
  - Add `anticipatePin: 1` to horizontal scroll animation to prevent flicker
  - Scope GSAP context to `parentRef` for proper cleanup
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6_

- [x] 2. Implement View All button toggle functionality
  - [x] 2.1 Add state management for layout mode
    - Import `useState` from React
    - Create `isGridView` state initialized to `false`
    - _Requirements: 3.1, 3.2_
  
  - [x] 2.2 Create handleViewToggle function
    - When switching to grid view: call `gsapContextRef.current.revert()` to stop animations
    - When switching to horizontal view: set `isGridView` to false (animations will reinitialize via useEffect)
    - Update `setIsGridView` state appropriately
    - _Requirements: 3.1, 3.3, 3.4, 3.5_
  
  - [x] 2.3 Add onClick handler to View All button
    - Add `onClick={handleViewToggle}` to the HoverButton component
    - Update button text to conditionally display "View Carousel" when `isGridView` is true, otherwise "View All"
    - _Requirements: 3.6_
  
  - [x] 2.4 Implement conditional layout rendering
    - Modify the `cardsRef` div className to switch between flex and grid layouts based on `isGridView`
    - Horizontal layout: `"w-full flex flex-nowrap lg:max-w-[85%] gap-12 mt-4"`
    - Grid layout: `"w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mt-4 max-w-7xl mx-auto"`
    - Update card item className to remove `shrink-0` and adjust width in grid mode
    - _Requirements: 3.2, 3.7_
  
  - [x] 2.5 Update animation useEffect dependency array
    - Add `isGridView` to the useEffect dependency array
    - This ensures animations reinitialize when switching back from grid to horizontal layout
    - Add condition to skip animation initialization if `isGridView` is true
    - _Requirements: 3.5_

- [x] 3. Fix content overflow and section isolation
  - Add `position: relative` to parent section (already present, verify)
  - Add `z-index: 10` via inline style to parent section
  - Add `isolation: 'isolate'` via inline style to parent section to create new stacking context
  - Verify `overflow-hidden` is present on parent section className (already present)
  - Remove the toast notification from animation start (cleanup)
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5_

- [x] 4. Checkpoint - Test animation initialization and button toggle
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 5. Implement responsive resize handler with reinitializatio
n
  - [ ] 5.1 Create debounced resize handler
    - Create `handleResize` function that checks `window.innerWidth > 1000`
    - If viewport shrinks below 1000px: revert GSAP context and set `isGridView` to true
    - If viewport expands above 1000px and not in grid mode: trigger animation reinitialization
    - Use `setTimeout` with 150ms delay to debounce resize events
    - Store timeout ID in a variable for cleanup
    - _Requirements: 4.1, 4.2, 4.5_
  
  - [ ] 5.2 Create separate useEffect for resize listener
    - Add new useEffect hook dedicated to resize handling
    - Add `isGridView` to dependency array
    - Register debounced resize listener on mount
    - Clean up timeout and remove event listener on unmount
    - _Requirements: 4.1, 4.2, 4.3_
  
  - [ ] 5.3 Add mobile default behavior
    - In the animation initialization useEffect, force grid view on mobile (`window.innerWidth <= 1000`)
    - Return early without creating animations on mobile
    - _Requirements: 4.4, 3.7_

- [ ] 6. Code cleanup and optimization
  - Remove all `toast` imports and calls (not needed for production)
  - Verify all console.warn statements for missing refs are in place
  - Ensure all cleanup functions properly remove event listeners
  - Verify GSAP context is stored in ref and cleaned up on unmount
  - Review className strings for any typos or unnecessary classes
  - _Requirements: All_

- [ ] 7. Final checkpoint - Verify all fixes work together
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- All tasks build on the existing component structure without major refactoring
- The component uses React hooks (useState, useEffect, useRef) and GSAP 3.x with ScrollTrigger
- Viewport threshold is consistently 1000px across all checks (not 1024px)
- Each task references specific requirements from requirements.md
- GSAP context cleanup is critical for preventing memory leaks and animation conflicts
- The resize handler uses debouncing to prevent excessive reinitialization
- Grid layout provides fallback for mobile and toggle functionality for desktop users
