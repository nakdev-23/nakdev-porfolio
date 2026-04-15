import * as React from "react"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "outline"
}

export function Badge({ className = "", variant = "default", ...props }: BadgeProps) {
  let variantStyles = ""
  switch (variant) {
    case "default":
      variantStyles = "bg-primary text-primary-foreground hover:bg-primary/80 border-transparent"
      break
    case "secondary":
      variantStyles = "bg-secondary text-secondary-foreground hover:bg-secondary/80 border-transparent"
      break
    case "outline":
      variantStyles = "text-foreground border-border"
      break
  }

  return (
    <div
      className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${variantStyles} ${className}`}
      {...props}
    />
  )
}
