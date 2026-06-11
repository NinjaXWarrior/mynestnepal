"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

const ToggleGroupContext = React.createContext({
  value: "",
  onValueChange: () => {},
  type: "single",
})

const ToggleGroup = React.forwardRef(({ 
  className, 
  value, 
  onValueChange, 
  type = "single",
  children, 
  ...props 
}, ref) => {
  return (
    <div
      ref={ref}
      className={cn("flex items-center justify-center gap-1", className)}
      role="group"
      {...props}
    >
      <ToggleGroupContext.Provider value={{ value, onValueChange, type }}>
        {children}
      </ToggleGroupContext.Provider>
    </div>
  )
})

ToggleGroup.displayName = "ToggleGroup"

const ToggleGroupItem = React.forwardRef(({ 
  className, 
  children, 
  value: itemValue,
  onClick,
  ...props 
}, ref) => {
  const { value, onValueChange, type } = React.useContext(ToggleGroupContext)
  
  const isActive = type === "single" ? value === itemValue : value?.includes(itemValue)

  const handleClick = (e) => {
    if (onClick) onClick(e)
    if (onValueChange) {
      if (type === "single") {
        onValueChange(itemValue)
      } else {
        // Multiple selection logic (if needed in future)
        const newValue = isActive 
          ? value.filter(v => v !== itemValue)
          : [...(value || []), itemValue]
        onValueChange(newValue)
      }
    }
  }

  return (
    <button
      ref={ref}
      type="button"
      role="radio"
      aria-checked={isActive}
      data-state={isActive ? "on" : "off"}
      onClick={handleClick}
      className={cn(
        "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "disabled:pointer-events-none disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
})

ToggleGroupItem.displayName = "ToggleGroupItem"

export { ToggleGroup, ToggleGroupItem }
