#!/usr/bin/env python3
import re

# Read the file
with open('/home/surendra-sir/work/nest-nepal/src/components/layout/header/DesktopNav.jsx', 'r') as f:
    content = f.read()

# Find all NavItem components and add the props if they don't have them
lines = content.split('\n')
result_lines = []
i = 0

while i < len(lines):
    line = lines[i]
    
    # Check if this line contains <NavItem
    if '<NavItem' in line:
        # Collect all lines until we find the closing >
        navitem_block = [line]
        j = i + 1
        while j < len(lines) and '>' not in lines[j]:
            navitem_block.append(lines[j])
            j += 1
        if j < len(lines):
            navitem_block.append(lines[j])
        
        # Check if descColor already exists in the block
        block_text = '\n'.join(navitem_block)
        if 'descColor' not in block_text:
            # Find the line with closing > and insert props before it
            for k, nav_line in enumerate(navitem_block):
                if '>' in nav_line and '</' not in nav_line:
                    # Insert the props before the >
                    indent = ' ' * (len(nav_line) - len(nav_line.lstrip()))
                    navitem_block.insert(k, indent + '  descColor={currentDropdownDescColor}')
                    navitem_block.insert(k+1, indent + '  hoverBorderColor={currentDropdownHoverBorder}')
                    break
        
        result_lines.extend(navitem_block)
        i = j + 1
    else:
        result_lines.append(line)
        i += 1

# Write back
with open('/home/surendra-sir/work/nest-nepal/src/components/layout/header/DesktopNav.jsx', 'w') as f:
    f.write('\n'.join(result_lines))

print("Updated all NavItem components successfully!")
