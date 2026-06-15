# Requirements Document

## Introduction

This document specifies the requirements for fixing three critical bugs in the NewTailoredSolutions component located at `/home/surendra-sir/work/nest-nepal/src/components/home/NewTailoredSolutions.jsx`. The component displays feature cards with GSAP-powered scroll animations and is experiencing issues with animation execution, content overflow from adjacent sections, and missing "View All" button functionality.

## Glossary

- **NewTailoredSolutions_Component**: The React component that displays "Why work with Nest Nepal?" feature cards with horizontal scroll animations
- **GSAP_Context**: The GSAP animation context created for managing ScrollTrigger animations
- **Scale_Animation**: The animation that scales the component from 0.93 to 1.0 and removes border radius
- **Horizontal_Scroll_Animation**: The animation that translates cards horizontally (-75% on x-axis) while the section is pinned
- **Feature_Cards**: The 6 card elements displayed in the horizontal scrolling container
- **View_All_Button**: The button labeled "View All" that should toggle between horizontal scroll and grid layout views
- **Grid_Layout**: An alternative display mode showing all feature cards in a responsive grid without horizontal scroll
- **Horizontal_Layout**: The default display mode with GSAP horizontal scrolling animation
- **Parent_Container**: The main section element (parentRef) that contains the entire component
- **Cards_Container**: The div element (cardsRef) that holds all feature cards and is animated horizontally
- **Overflow_Issue**: Content from the next section (EmailSolutions) becoming visible within or beneath the current section
- **Desktop_Viewport**: Browser window width greater than 1000 pixels

## Requirements

### Requirement 1: GSAP Animation Initialization and Execution

**User Story:** As a user viewing the website on desktop, I want the NewTailoredSolutions section to animate smoothly as I scroll, so that I experience the intended visual effects.

#### Acceptance Criteria

1. WHEN the page loads and window width is greater than 1000 pixels, THE GSAP_Context SHALL initialize both Scale_Animation and Horizontal_Scroll_Animation
2. WHEN the user scrolls and the Parent_Container reaches 60% from the top of the viewport, THE Scale_Animation SHALL begin executing
3. WHEN the Scale_Animation completes, THE Parent_Container SHALL have a scale value of 1.0 and borderRadius of 0px
4. WHEN the Parent_Container reaches the top of the viewport, THE Horizontal_Scroll_Animation SHALL pin the section and begin translating Cards_Container
5. WHEN the user scrolls through the pinned section, THE Cards_Container SHALL smoothly translate to x: -75%
6. WHEN window width is 1000 pixels or less, THE NewTailoredSolutions_Component SHALL NOT initialize any GSAP animations

### Requirement 2: Content Isolation and Overflow Prevention

**User Story:** As a user viewing the website, I want only the NewTailoredSolutions content to be visible within its section boundaries, so that content from other sections doesn't interfere with the visual presentation.

#### Acceptance Criteria

1. WHEN the NewTailoredSolutions section is rendered, THE Parent_Container SHALL contain all child elements without overflow
2. WHEN the Horizontal_Scroll_Animation is active, THE Cards_Container SHALL NOT allow content to overflow beyond the Parent_Container boundaries
3. WHEN the section immediately following NewTailoredSolutions (EmailSolutions) is rendered, THE EmailSolutions content SHALL NOT be visible within the NewTailoredSolutions section area
4. WHEN the user scrolls past the NewTailoredSolutions section, THE Parent_Container SHALL properly release the pin and allow normal scrolling to continue
5. THE Parent_Container SHALL have proper CSS overflow properties to prevent content leakage from adjacent sections

### Requirement 3: View All Button Toggle Functionality

**User Story:** As a user, I want to click the "View All" button to switch between horizontal scrolling and grid views, so that I can view all feature cards simultaneously if preferred.

#### Acceptance Criteria

1. WHEN the View_All_Button is clicked for the first time, THE NewTailoredSolutions_Component SHALL transition from Horizontal_Layout to Grid_Layout
2. WHEN Grid_Layout is active, THE Cards_Container SHALL display all Feature_Cards in a responsive grid without horizontal scroll
3. WHEN Grid_Layout is active, THE GSAP_Context SHALL be paused or reverted to prevent animation conflicts
4. WHEN the View_All_Button is clicked while in Grid_Layout, THE NewTailoredSolutions_Component SHALL transition back to Horizontal_Layout
5. WHEN transitioning back to Horizontal_Layout, THE GSAP_Context SHALL be reinitialized with both Scale_Animation and Horizontal_Scroll_Animation
6. WHEN the view mode changes, THE View_All_Button text SHALL update to reflect the current state (e.g., "View Carousel" when in Grid_Layout)
7. WHEN window width is 1000 pixels or less, THE View_All_Button SHALL display Grid_Layout by default without animation toggle functionality

### Requirement 4: Responsive Behavior and Animation Cleanup

**User Story:** As a user resizing the browser window, I want animations to properly initialize or cleanup based on viewport width, so that the experience is optimal for my screen size.

#### Acceptance Criteria

1. WHEN the window is resized from above 1000 pixels to 1000 pixels or below, THE GSAP_Context SHALL be reverted and all animations SHALL be cleaned up
2. WHEN the window is resized from 1000 pixels or below to above 1000 pixels, THE GSAP_Context SHALL be initialized with both animations
3. WHEN the component unmounts, THE GSAP_Context SHALL be reverted and all event listeners SHALL be removed
4. WHEN window width is 1000 pixels or less, THE Feature_Cards SHALL be displayed in a vertical or responsive grid layout without horizontal scroll
5. THE resize event listener SHALL properly handle rapid resize events without creating duplicate animation instances
