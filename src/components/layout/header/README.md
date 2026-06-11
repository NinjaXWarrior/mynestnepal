# Desktop Navigation Component - Refactored

## Overview
The navbar has been refactored into smaller, optimized components for better performance and maintainability while preserving the original design.

## Structure

```
header/
├── DesktopNav.jsx              # Main component (optimized)
├── DesktopNav.backup.jsx       # Original backup
├── NavItem.jsx                 # Menu item component (memoized)
│
├── components/                 # Sub-components
│   ├── AuthButtons.jsx         # Login & Get Started buttons
│   ├── CloudMenu.jsx           # Cloud dropdown menu
│   ├── DomainMenu.jsx          # Domain dropdown menu
│   ├── HostingMenu.jsx         # Hosting dropdown menu
│   ├── MegaMenu.jsx            # Mega menu wrapper with portal
│   ├── MenuSection.jsx         # Reusable menu section
│   ├── NavLinks.jsx            # Navigation links
│   └── SVGIcons.jsx            # SVG icon components
│
├── config/                     # Configuration files
│   ├── navData.js              # Navigation menu data
│   └── themeConfig.js          # Theme colors by pathname
│
└── hooks/                      # Custom hooks
    └── useNavigation.js        # Navigation state management
```

## Key Optimizations

### 1. Component Memoization
- All components use `React.memo()` to prevent unnecessary re-renders
- Only re-render when props actually change

### 2. Separated Concerns
- **Data**: Moved to `config/navData.js`
- **Theme**: Moved to `config/themeConfig.js`
- **Logic**: Extracted to `hooks/useNavigation.js`
- **UI**: Split into focused components

### 3. Custom Hook for State Management
The `useNavigation` hook encapsulates all navigation state:
- Menu open/close states
- Refs management
- Click handlers
- Body overflow handling

### 4. Configuration-Driven Menus
All menu items are defined in `navData.js`, making it easy to:
- Add/remove menu items
- Update links and descriptions
- Modify icons

### 5. Theme Configuration
Theme colors are centralized in `themeConfig.js`:
- Easy to add new page themes
- Consistent color management
- Single source of truth

## Benefits

1. **Performance**
   - Memoized components reduce re-renders
   - Smaller component trees
   - Better code splitting potential

2. **Maintainability**
   - Single responsibility per component
   - Easy to locate and update code
   - Clear file organization

3. **Scalability**
   - Simple to add new menu sections
   - Easy to modify themes
   - Configuration-based approach

4. **Developer Experience**
   - Smaller files are easier to understand
   - Better IDE navigation
   - Clear component boundaries

## Usage

The main component API remains unchanged:

```jsx
<DesktopNav
  desktopNavTextClassName="text-[#353535]"
  desktopNavHoverClassName="hover:text-black"
/>
```

## Adding New Menu Items

### 1. Update navData.js

```javascript
export const yourMenuData = {
  sections: [
    {
      title: "Section Title",
      items: [
        {
          name: "Menu Item",
          desc: "Description",
          href: "/link",
          icon: "/path/to/icon.svg",
          iconSize: { w: 40, h: 40 }
        }
      ]
    }
  ]
};
```

### 2. Create Menu Component (if needed)

Follow the pattern in `DomainMenu.jsx`, `HostingMenu.jsx`, or `CloudMenu.jsx`.

### 3. Add to MegaMenu.jsx

Import and add your new menu component to the mega menu.

## Performance Notes

- Components only re-render when their specific props change
- Portal usage keeps dropdown outside main DOM tree
- Event listeners are properly cleaned up
- Body overflow is managed efficiently

## Backup

The original file is saved as `DesktopNav.backup.jsx` for reference.
