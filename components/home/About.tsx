import * as React from "react"
import { Section } from "@/components/ui/Section"

export function About() {
  return (
    <Section id="about" className="bg-muted/50">
      <div className="max-w-4xl mx-auto text-center space-y-6">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">เกี่ยวกับเรา</h2>
        <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
          <p>
            เพจ <strong>นัก dev ฝึกหัด</strong> เกิดจากความตั้งใจที่จะแบ่งปันประสบการณ์และความรู้
            จากการทำงานจริงในสายอาชีพโปรแกรมเมอร์กว่า 5 ปี ไม่ว่าจะเป็นเรื่องของการเขียนโปรแกรม
            สถาปัตยกรรมระบบ จนไปถึงเรื่องที่กำลังมาแรงอย่าง AI
          </p>
          <p>
            เราเชื่อในคำกล่าวที่ว่า "การเรียนรู้ไม่มีที่สิ้นสุด"
            เนื้อหาในเพจของเราจึงถูกออกแบบมาให้ <strong>เหมาะกับทุกคน ทุกเพศ ทุกวัย</strong>
            ตั้งแต่ผู้ที่ไม่มีพื้นฐานเลย จนถึงนักพัฒนาระดับมืออาชีพที่ต้องการอัปเดตเทรนด์ใหม่ๆ
          </p>
        </div>
      </div>
    </Section>
  )
}
