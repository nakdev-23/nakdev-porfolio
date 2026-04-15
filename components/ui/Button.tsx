import * as React from "react"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "secondary" | "outline" | "ghost"
  size?: "default" | "sm" | "lg" | "icon"
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "default", size = "default", ...props }, ref) => {
    
    let baseStyles = "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-50"
    
    let variantStyles = ""
    switch (variant) {
      case "default":
        variantStyles = "bg-primary text-primary-foreground shadow hover:bg-primary/90"
        break
      case "secondary":
        variantStyles = "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80"
        break
      case "outline":
        variantStyles = "border border-border bg-background shadow-sm hover:bg-accent hover:text-accent-foreground"
        break
      case "ghost":
        variantStyles = "hover:bg-accent hover:text-accent-foreground"
        break
    }

    let sizeStyles = ""
    switch (size) {
      case "default":
        sizeStyles = "h-9 px-4 py-2"
        break
      case "sm":
        sizeStyles = "h-8 rounded-md px-3 text-xs"
        break
      case "lg":
        sizeStyles = "h-10 rounded-md px-8"
        break
      case "icon":
        sizeStyles = "h-9 w-9"
        break
    }

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variantStyles} ${sizeStyles} ${className}`}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"
