import * as React from "react"

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  id?: string
  container?: boolean
}

export function Section({ className = "", id, container = true, children, ...props }: SectionProps) {
  return (
    <section id={id} className={`py-16 md:py-24 lg:py-32 ${className}`} {...props}>
      {container ? (
        <div className="container mx-auto px-4 md:px-8">
          {children}
        </div>
      ) : (
        children
      )}
    </section>
  )
}
