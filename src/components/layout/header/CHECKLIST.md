# Post-Refactor Verification Checklist

Use this checklist to verify the refactored navbar works correctly.

## Visual Verification

### Desktop View
- [ ] Navbar displays correctly at all screen sizes (1024px+)
- [ ] All three main menu items are visible (Domains, Servers & Hosting, Email & Cloud)
- [ ] Login and Get Started buttons are visible and styled correctly
- [ ] Hover effects work on all clickable elements

### Dropdown Menus
- [ ] **Domains** dropdown opens when clicked
  - [ ] Shows "Registration & Lookup" section
  - [ ] Shows "Transfer & Migration" section
  - [ ] Shows banner on the right side
  - [ ] All icons are visible
  - [ ] All links are clickable
  
- [ ] **Servers & Hosting** dropdown opens when clicked
  - [ ] Shows "Hosting Options" section
  - [ ] Shows "Code Based" section
  - [ ] Shows "International VPS" section
  - [ ] Shows "Nepal Based VPS" subsection
  - [ ] Shows "Business" section
  - [ ] All icons are visible
  - [ ] All links are clickable

- [ ] **Email & Cloud** dropdown opens when clicked
  - [ ] Shows "Google" section with VPN subsection
  - [ ] Shows "Microsoft" section
  - [ ] Shows "Zoho" section
  - [ ] Shows "Others" section
  - [ ] All icons are visible
  - [ ] All links are clickable

## Interaction Testing

### Opening/Closing Behavior
- [ ] Click on menu item opens dropdown
- [ ] Click on same menu item again closes dropdown
- [ ] Click on different menu item switches dropdown
- [ ] Click outside dropdown closes it
- [ ] Click on menu item link closes dropdown
- [ ] ESC key closes dropdown (if implemented)

### Animation
- [ ] Dropdown slides down smoothly
- [ ] Dropdown slides up smoothly when closing
- [ ] Horizontal slide animation works when switching menus
- [ ] No flickering or jumps during animation

### Theme Colors
Test on these pages (colors should change based on route):

- [ ] `/` (default theme)
- [ ] `/aws/` (orange theme)
- [ ] `/microsoft-office-ltsc/` (blue gradient theme)
- [ ] `/zoom-partner-in-nepal/` (blue theme)
- [ ] `/microsoft-defender-in-nepal/` (dark blue theme)
- [ ] `/zoho-bigin/` (teal theme with white text)
- [ ] `/microsoft-power-bi-in-nepal/` (orange gradient theme)
- [ ] `/google-cloud/` (google blue theme)

### Body Overflow
- [ ] Body scroll is disabled when dropdown is open
- [ ] Body scroll is re-enabled when dropdown closes
- [ ] No scroll issues on mobile

## Functional Testing

### Links
- [ ] All domain-related links navigate correctly
- [ ] All hosting-related links navigate correctly
- [ ] All cloud-related links navigate correctly
- [ ] External links open in same/new tab as expected
- [ ] Login link goes to correct URL
- [ ] Get Started button goes to correct URL

### Responsive Behavior
- [ ] Desktop nav shows at lg breakpoint (1024px+)
- [ ] Desktop nav hides below lg breakpoint
- [ ] No layout shift when switching between breakpoints

## Performance Testing

### Developer Tools
- [ ] Open React DevTools Profiler
- [ ] Click through menus and verify minimal re-renders
- [ ] Check that closed menus don't re-render
- [ ] Verify NavItem components are memoized

### Console
- [ ] No errors in browser console
- [ ] No warnings in browser console
- [ ] No missing prop warnings
- [ ] No key prop warnings

### Network
- [ ] All icons load successfully
- [ ] No 404 errors for images
- [ ] Images are properly optimized

## Code Quality

### Files Structure
- [ ] All files are in correct directories
- [ ] Naming conventions are consistent
- [ ] No unused files remain

### Imports
- [ ] All imports resolve correctly
- [ ] No circular dependencies
- [ ] Tree-shaking works (check bundle)

### Type Safety
- [ ] No TypeScript errors (if applicable)
- [ ] Props are correctly typed
- [ ] No `any` types used unnecessarily

## Accessibility

### Keyboard Navigation
- [ ] Tab through navigation items
- [ ] Enter/Space opens dropdown
- [ ] Arrow keys navigate within dropdown (if implemented)
- [ ] Focus is visible on all interactive elements

### Screen Readers
- [ ] Navigation has proper ARIA labels (if implemented)
- [ ] Dropdown state is announced
- [ ] Menu items are properly labeled

### Color Contrast
- [ ] Text meets WCAG AA standards
- [ ] Focus indicators are visible
- [ ] Color is not the only differentiator

## Browser Compatibility

Test in:
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

## Edge Cases

### Rapid Interaction
- [ ] Rapid clicking doesn't break state
- [ ] Hover during animation doesn't cause issues
- [ ] Quick menu switching works smoothly

### Navigation During Animation
- [ ] Clicking link during animation still works
- [ ] Closing during animation doesn't cause errors

### Portal Behavior
- [ ] Portal mounts correctly
- [ ] Portal unmounts cleanly
- [ ] No orphaned DOM elements

## Rollback Plan

If issues are found:

```bash
# Quick rollback
cd src/components/layout/header
mv DesktopNav.jsx DesktopNav.new.jsx
mv DesktopNav.backup.jsx DesktopNav.jsx

# Then investigate and fix issues
# When ready, switch back
mv DesktopNav.jsx DesktopNav.backup.jsx
mv DesktopNav.new.jsx DesktopNav.jsx
```

## Performance Metrics

Compare before/after using React DevTools Profiler:

| Metric | Before | After | Goal |
|--------|--------|-------|------|
| Initial render time | __ ms | __ ms | < 50ms |
| Menu open time | __ ms | __ ms | < 30ms |
| Component re-renders | __ | __ | < 20 |
| Memory usage | __ MB | __ MB | < 2MB |

## Sign-off

- [ ] All visual tests pass
- [ ] All interaction tests pass
- [ ] All functional tests pass
- [ ] All performance tests pass
- [ ] No regressions found
- [ ] Team has reviewed changes
- [ ] Documentation is complete
- [ ] Ready for production

**Tested by**: _______________  
**Date**: _______________  
**Status**: ⬜ Pass | ⬜ Fail | ⬜ Needs Review

## Notes

(Add any observations, issues, or concerns here)

---

## Quick Fix Common Issues

### Dropdown not opening
```javascript
// Check hooks/useNavigation.js
// Verify state updates are working
```

### Wrong colors showing
```javascript
// Check config/themeConfig.js
// Verify pathname matches exactly
```

### Icons not loading
```javascript
// Check config/navData.js
// Verify icon paths are correct
// Check public/images folder
```

### Animation stuttering
```javascript
// Check components/MegaMenu.jsx
// May need to adjust duration values
```

### Memory leaks
```javascript
// Check hooks/useNavigation.js
// Verify useEffect cleanup functions
```
