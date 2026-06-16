# Implementation Plan

## Overview

This implementation plan follows the bugfix exploratory workflow using the bug condition methodology. The plan consists of three phases: (1) write exploration tests that surface counterexamples on unfixed code, (2) write preservation tests that capture existing non-animation behavior, and (3) implement the fix and verify both test suites pass.

## Tasks

- [x] 1. Write bug condition exploration test
  - **Property 1: Bug Condition** - Callback-Based Animation System Detection
  - **CRITICAL**: This test MUST FAIL on unfixed code - failure confirms the bug exists
  - **DO NOT attempt to fix the test or the code when it fails**
  - **NOTE**: This test encodes the expected behavior - it will validate the fix when it passes after implementation
  - **GOAL**: Surface counterexamples that demonstrate the bug exists (multiple simultaneous animations, glitching, animations not scrubbed to scroll)
  - **Scoped PBT Approach**: Focus on deterministic scroll scenarios that reliably trigger the bug (scrolling from section 0 to section 2, fast scrolling between sections)
  - Test that scrolling into section 2 triggers only 2 animations (hide previous image, reveal current image), NOT 3+ animations from the loop `for (let i = 0; i < index; i++)`
  - Test that animations are scrubbed to scroll position (animation progress pauses when scrolling stops)
  - Test that fast scrolling between sections doesn't cause glitching/flickering (animations are synchronized via single timeline)
  - Test that first image (index 0) is immediately visible without animation delay
  - Run test on UNFIXED code
  - **EXPECTED OUTCOME**: Test FAILS (this is correct - it proves the bug exists)
  - Document counterexamples found:
    - Multiple GSAP animations firing simultaneously (3+ animations when entering section 2)
    - Glitching/flickering during fast scroll transitions
    - Animations continuing to play when scroll stops (not scrubbed)
    - First image having visible delay on component mount
  - Mark task complete when test is written, run, and failure is documented
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5_

- [x] 2. Write preservation property tests (BEFORE implementing fix)
  - **Property 2: Preservation** - Non-Animation Visual Behavior
  - **IMPORTANT**: Follow observation-first methodology
  - Observe behavior on UNFIXED code for non-animation features
  - Observe: Mobile rendering shows static images below sections when viewport < 1024px
  - Observe: Laptop frame maintains sticky positioning at `top-20`
  - Observe: ScrollTrigger activation points are at `start: "top 65%"` and `end: "bottom 65%"`
  - Observe: clipPath values use `inset(100% 0% 0% 0%)` for hidden-from-top, `inset(0% 0% 100% 0%)` for hidden-from-bottom, `inset(0% 0% 0% 0%)` for visible
  - Observe: Images use absolute positioning with z-index stacking (index + 1)
  - Observe: ScrollTrigger cleanup kills all triggers in useEffect return
  - Write property-based tests capturing these observed behavior patterns:
    - For all viewport widths < 1024px: mobile images are rendered statically
    - For all desktop viewports: laptop frame is sticky at top-20
    - For all scroll positions: trigger points activate at 65% viewport
    - For all image states: clipPath values match expected inset patterns
    - For all component unmounts: ScrollTrigger cleanup executes
  - Property-based testing generates many test cases for stronger guarantees
  - Run tests on UNFIXED code
  - **EXPECTED OUTCOME**: Tests PASS (this confirms baseline behavior to preserve)
  - Mark task complete when tests are written, run, and passing on unfixed code
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7_

- [ ] 3. Fix for Solutions Image Animation Issues

  - [-] 3.1 Implement scroll-scrubbed timeline-based animations
    - Replace `ScrollTrigger.create()` with callback-based `onEnter`/`onLeaveBack` approach
    - Create `gsap.timeline()` for each section (index > 0) with scroll-scrubbed ScrollTrigger
    - Add `scrub: 1` parameter to ScrollTrigger config for 1-second smoothing lag
    - Remove the loop `for (let i = 0; i < index; i++)` that hides all previous images
    - Calculate `previousVisibleIndex = index - 1` to identify single image to hide
    - For each timeline, add exactly two animations:
      - Hide previous image: `timeline.to(solutionImagesRef.current[index - 1], { clipPath: "inset(0% 0% 100% 0%)", ease: "power2.inOut" }, 0)`
      - Reveal current image: `timeline.to(solutionImagesRef.current[index], { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.out" }, 0)`
    - Use same time label (0) for parallel animation execution
    - Remove `duration` parameter (controlled by scrub instead)
    - Keep trigger configuration: `trigger: section, start: "top 65%", end: "bottom 65%"`
    - Add `toggleActions: "play none none reverse"` for bidirectional scroll handling
    - _Bug_Condition: isBugCondition(scrollEvent) where scrollEvent.targetSection.index > 0 AND scrollTriggerUsesCallbacks(targetSection) AND NOT animationIsScrubbedToScrollProgress(targetSection)_
    - _Expected_Behavior: onlyTwoImagesAnimate(result) AND animationIsScrubbedToScroll(result) AND noGlitchingOrFlickering(result) AND animationPausesWhenScrollStops(result)_
    - _Preservation: Preserve clipPath values, trigger points, z-index stacking, mobile rendering, sticky positioning, cleanup_
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 3.1, 3.2, 3.3, 3.4, 3.6, 3.7_

  - [ ] 3.2 Fix first image initialization
    - Remove the `gsap.to()` animation for first image (index 0)
    - Remove the entire `if (index === 0)` block that animates first image
    - Ensure first image has inline style `clipPath: "inset(0% 0% 0% 0%)"` set directly in JSX or via initial state
    - No animation delay - first image should be immediately visible on component mount
    - _Bug_Condition: Component initialization where first image uses duration-based animation instead of immediate visibility_
    - _Expected_Behavior: First image is immediately visible with clipPath "inset(0% 0% 0% 0%)" without animation delay_
    - _Preservation: Preserve first image visibility state (fully visible from start)_
    - _Requirements: 2.5_

  - [ ] 3.3 Verify bug condition exploration test now passes
    - **Property 1: Expected Behavior** - Scroll-Scrubbed Timeline Animations
    - **IMPORTANT**: Re-run the SAME test from task 1 - do NOT write a new test
    - The test from task 1 encodes the expected behavior
    - When this test passes, it confirms the expected behavior is satisfied
    - Run bug condition exploration test from step 1
    - Verify only 2 animations execute during section transitions (not 3+)
    - Verify animations are scrubbed to scroll position (pause when scroll stops)
    - Verify no glitching/flickering during fast scrolling
    - Verify first image is immediately visible without delay
    - **EXPECTED OUTCOME**: Test PASSES (confirms bug is fixed)
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5_

  - [ ] 3.4 Verify preservation tests still pass
    - **Property 2: Preservation** - Non-Animation Visual Behavior Preserved
    - **IMPORTANT**: Re-run the SAME tests from task 2 - do NOT write new tests
    - Run preservation property tests from step 2
    - Verify mobile rendering still shows static images for viewport < 1024px
    - Verify laptop frame sticky positioning still works at top-20
    - Verify ScrollTrigger trigger points still activate at 65% viewport
    - Verify clipPath values still use correct inset patterns
    - Verify z-index stacking still works correctly
    - Verify ScrollTrigger cleanup still kills all triggers
    - **EXPECTED OUTCOME**: Tests PASS (confirms no regressions)
    - Confirm all tests still pass after fix (no regressions)
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7_

- [ ] 4. Checkpoint - Ensure all tests pass
  - Run all tests (exploration + preservation)
  - Verify no regressions in mobile/desktop rendering
  - Test scroll behavior at varying speeds (slow, medium, fast)
  - Test bidirectional scrolling (forward and backward)
  - Use browser DevTools to verify max 2 GSAP animations active at any time
  - Verify animations pause when scrolling stops (scrub validation)
  - Verify no console errors or warnings
  - Ask the user if questions arise

## Task Dependency Graph

```json
{
  "waves": [
    {
      "name": "Exploration Testing",
      "tasks": ["1", "2"]
    },
    {
      "name": "Implementation",
      "tasks": ["3.1", "3.2"]
    },
    {
      "name": "Verification",
      "tasks": ["3.3", "3.4", "4"]
    }
  ]
}
```

```mermaid
graph TD
    A[1. Write bug condition exploration test] --> C[3. Fix for Solutions Image Animation Issues]
    B[2. Write preservation property tests] --> C
    C --> D[3.1 Implement scroll-scrubbed timeline-based animations]
    C --> E[3.2 Fix first image initialization]
    D --> F[3.3 Verify bug condition exploration test now passes]
    E --> F
    F --> G[3.4 Verify preservation tests still pass]
    G --> H[4. Checkpoint - Ensure all tests pass]
```

## Notes

- Tasks 1 and 2 are exploratory and MUST be completed BEFORE implementing the fix in task 3
- Task 1 should FAIL on unfixed code (this confirms the bug exists)
- Task 2 should PASS on unfixed code (this captures baseline behavior to preserve)
- Tasks 3.3 and 3.4 re-run the SAME tests from tasks 1 and 2 (do NOT write new tests)
- The **Property N:** format enables hover status for property-based tests
- All tasks include specification references (_Bug_Condition_, _Expected_Behavior_, _Preservation_, _Requirements_) linking to the design document
