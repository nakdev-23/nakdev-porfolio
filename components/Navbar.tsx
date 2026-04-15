import * as React from "react"
import Link from "next/link"

export function Navbar() {
  return (
    <nav className="flex items-center gap-6 text-sm font-medium">
      <Link href="#about" className="transition-colors hover:text-primary">
        เกี่ยวกับเรา
      </Link>
      <Link href="#skills" className="transition-colors hover:text-primary">
        ทักษะ
      </Link>
      <Link href="#projects" className="transition-colors hover:text-primary">
        ผลงาน
      </Link>
      <Link href="#contact" className="transition-colors hover:text-primary">
        ติดต่อ
      </Link>
    </nav>
  )
}
