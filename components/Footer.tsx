import * as React from "react"

export function Footer() {
  return (
    <footer className="border-t border-border/40 py-6 md:py-0">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 md:h-16 md:flex-row md:px-8">
        <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
          &copy; {new Date().getFullYear()} นัก dev ฝึกหัด. All rights reserved.
        </p>
        <div className="flex gap-4">
          <a
            href="https://facebook.com/nukdev"
            target="_blank"
            rel="noreferrer"
            className="text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            Facebook Page
          </a>
        </div>
      </div>
    </footer>
  )
}
