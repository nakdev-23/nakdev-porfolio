"use client"
import * as React from "react"
import { Section } from "@/components/ui/Section"
import { Button } from "@/components/ui/Button"

export function Hero() {
  return (
    <Section id="home" className="min-h-[80vh] flex items-center pt-24 md:pt-32">
      <div className="flex flex-col items-center text-center space-y-8 animate-in fade-in zoom-in duration-700">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
          สวัสดีครับ ผม<span className="text-primary">นัก dev ฝึกหัด</span>
        </h1>
        <p className="max-w-2xl text-lg md:text-xl text-muted-foreground leading-relaxed">
          แบ็คกราวน์โปรแกรมเมอร์ 5 ปี+ เจ้าของเพจที่มีผู้ติดตามกว่า 1.6k+ มุ่งเน้นการแบ่งปันความรู้ด้าน Development และการประยุกต์ใช้งาน AI ในโลกยุคใหม่
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <Button variant="default" size="lg" onClick={() => window.location.href='#projects'}>
            ดูผลงาน
          </Button>
          <Button variant="outline" size="lg" onClick={() => window.location.href='#contact'}>
            ติดต่องาน
          </Button>
        </div>
      </div>
    </Section>
  )
}
