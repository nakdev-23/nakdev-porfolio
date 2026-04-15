"use client"
import * as React from "react"
import Link from "next/link"
import { Navbar } from "./Navbar"
import { Button } from "./ui/Button"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="container mx-auto flex h-14 max-w-screen-2xl items-center justify-between px-4 md:px-8">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center space-x-2">
            <span className="font-bold text-primary sm:inline-block">
              นัก dev ฝึกหัด
            </span>
          </Link>
        </div>
        <div className="hidden md:flex flex-1 items-center justify-end space-x-6">
          <Navbar />
          <Button variant="default" size="sm" onClick={() => window.location.href='#contact'}>
            ติดต่องาน
          </Button>
        </div>
        {/* Mobile menu could go here */}
        <div className="flex md:hidden items-center justify-end">
          <Button variant="ghost" size="sm">
            เมนู
          </Button>
        </div>
      </div>
    </header>
  )
}
