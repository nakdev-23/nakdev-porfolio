import * as React from "react"
import { Section } from "@/components/ui/Section"

export function Contact() {
  return (
    <Section id="contact" className="bg-muted/50">
      <div className="max-w-4xl mx-auto text-center space-y-6">
        <h2 className="text-3xl font-bold tracking-tight">ติดต่องาน</h2>
        <p className="text-muted-foreground text-lg leading-relaxed">
          สนใจร่วมงาน จ้างพัฒนาระบบ หรือลงโฆษณาบนเพจ "นัก dev ฝึกหัด" สามารถติดต่อเราได้ทางช่องทางด้านล่างนี้
        </p>
        <div className="flex flex-col items-center justify-center space-y-2 pt-4 text-foreground font-medium text-lg">
          <p>Email: contact@nukdev.example.com</p>
          <p>Facebook: นัก dev ฝึกหัด</p>
        </div>
      </div>
    </Section>
  )
}

