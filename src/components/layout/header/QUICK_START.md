# Quick Start Guide - Desktop Navigation

## Common Tasks

### 1. Add a New Menu Item

**Location**: `config/navData.js`

```javascript
// In domainMenuData, hostingMenuData, or cloudMenuData
{
  name: "Your Service Name",
  desc: "Brief description of your service",
  href: "/your-link",
  icon: "/images/path/to/icon.svg",
  iconSize: { w: 40, h: 40 }
}
```

### 2. Add a New Page Theme

**Location**: `config/themeConfig.js`

```javascript
export const buttonBgColorMap = {
  "/your-page/": "bg-[#YOUR_COLOR]",
  // ...existing
};

export const dropdownBgColorMap = {
  "/your-page/": "bg-[#YOUR_BG_COLOR]",
  // ...existing
};

// Repeat for other color maps...
```

### 3. Change Menu Section Title

**Location**: `config/navData.js`

```javascript
{
  title: "Your New Title", // Change this
  items: [...]
}
```

### 4. Modify Menu Item Icon

**Location**: `config/navData.js`

```javascript
{
  icon: "/new/icon/path.svg", // Update this
  iconSize: { w: 32, h: 32 } // Adjust size if needed
}
```

### 5. Update Menu Descriptions

**Location**: `config/navData.js`

```javascript
{
  desc: "Your new description text" // Update this
}
```

## File Quick Reference

```
header/
├── DesktopNav.jsx          ← Main component (rarely edit)
├── NavItem.jsx             ← Individual menu item style
│
├── components/             ← UI components (rarely edit)
│   ├── AuthButtons.jsx     
│   ├── CloudMenu.jsx       
│   ├── DomainMenu.jsx      
│   ├── HostingMenu.jsx     
│   ├── MegaMenu.jsx        
│   ├── MenuSection.jsx     
│   ├── NavLinks.jsx        
│   └── SVGIcons.jsx        
│
├── config/                 ← EDIT THESE MOST OFTEN
│   ├── navData.js         ← Add/edit menu items here
│   └── themeConfig.js     ← Add/edit colors here
│
└── hooks/                  ← Logic (rarely edit)
    └── useNavigation.js    
```

## What to Edit When

| Task | File to Edit | Section |
|------|--------------|---------|
| Add menu item | `config/navData.js` | Relevant menu data object |
| Change colors | `config/themeConfig.js` | Color maps |
| Update link | `config/navData.js` | Item `href` |
| Change icon | `config/navData.js` | Item `icon` |
| Add new menu | Create new file in `components/` | Follow pattern |
| Modify animation | `components/MegaMenu.jsx` | Motion settings |
| Change layout | `components/MenuSection.jsx` | Grid/spacing |

## Common Patterns

### Adding a Subsection

```javascript
{
  title: "Main Section",
  items: [...],
  subsection: {
    title: "Subsection Title",
    items: [
      {
        name: "Item",
        desc: "Description",
        href: "/link",
        icon: "/icon.svg",
        iconSize: { w: 32, h: 32 }
      }
    ]
  }
}
```

### Custom Section Styling

Already handled by `MenuSection.jsx` - no changes needed!

### Adding External Links

```javascript
{
  name: "External Service",
  href: "https://external-site.com", // Full URL
  // ...rest of config
}
```

## Debugging Tips

### Menu Not Opening?
- Check `hooks/useNavigation.js` for state issues
- Verify ref setup in `DesktopNav.jsx`

### Wrong Colors?
- Check pathname in browser
- Verify color map keys in `config/themeConfig.js`
- Ensure pathname matches exactly (with trailing slash)

### Item Not Showing?
- Check `config/navData.js` for typos
- Verify menu is included in `components/MegaMenu.jsx`
- Check browser console for errors

### Icon Not Loading?
- Verify icon path is correct
- Check icon exists in public folder
- Verify iconSize is set

## Best Practices

✅ **DO**
- Add new items to config files
- Test in both desktop and mobile
- Keep descriptions concise
- Use descriptive names
- Follow existing patterns

❌ **DON'T**
- Edit component files directly (unless needed)
- Hardcode values in JSX
- Skip the iconSize property
- Use very long descriptions
- Break existing structure

## Emergency Rollback

If something breaks:

```bash
# Restore original file
mv src/components/layout/header/DesktopNav.backup.jsx \
   src/components/layout/header/DesktopNav.jsx

# Delete new structure (optional)
rm -rf src/components/layout/header/components
rm -rf src/components/layout/header/config
rm -rf src/components/layout/header/hooks
```

## Need Help?

1. Check `README.md` for detailed structure
2. Check `OPTIMIZATION_SUMMARY.md` for performance details
3. Review existing items in `config/navData.js` as examples
4. Check browser console for error messages
