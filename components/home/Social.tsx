"use client"
import * as React from "react"
import { Section } from "@/components/ui/Section"
import { Button } from "@/components/ui/Button"

export function Social() {
  return (
    <Section id="social">
      <div className="flex flex-col items-center justify-center p-8 md:p-16 text-center rounded-3xl bg-primary text-primary-foreground">
        <h2 className="text-3xl font-bold tracking-tight mb-4">ติดตามเนื้อหาดีๆ จากเรา</h2>
        <p className="max-w-2xl text-primary-foreground/80 mb-8 text-lg">
          พบกับสาระความรู้ เทคนิคการเขียนโปรแกรม และเรื่องราวเกี่ยวกับ AI ที่อัปเดตเป็นประจำได้ที่เพจ "นัก dev ฝึกหัด"
        </p>
        <Button variant="secondary" size="lg" className="rounded-full font-bold" onClick={() => window.open('https://facebook.com/nukdev', '_blank')}>
          ติดตามเพจ Facebook
        </Button>
      </div>
    </Section>
  )
}
