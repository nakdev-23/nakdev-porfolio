"use client"
import * as React from "react"
import Link from "next/link"
import { Section } from "@/components/ui/Section"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"

const projects = [
  {
    title: "AI Development Platform",
    description: "แพลตฟอร์มการพัฒนา AI สำหรับธุรกิจขนาดกลางและขนาดย่อม เพื่อให้เข้าถึงเทคโนโลยีใหม่ๆ ได้ง่ายขึ้น",
    tags: ["Next.js", "GPT-4", "Supabase"],
    link: "#"
  },
  {
    title: "E-Commerce System",
    description: "ระบบอีคอมเมิร์ซเต็มรูปแบบ รองรับการจัดการสินค้า ตะกร้า และระบบชำระเงิน พร้อม Dashboard หลังบ้าน",
    tags: ["React", "Node.js", "PostgreSQL"],
    link: "#"
  },
  {
    title: "Dev Learning Platform",
    description: "ระบบจองและเรียนคอร์สออนไลน์สำหรับผู้ที่สนใจศึกษาเกี่ยวกับการเขียนโปรแกรมเบื้องต้นจนถึงระดับสูง",
    tags: ["TypeScript", "Tailwind CSS", "Firebase"],
    link: "#"
  }
]

export function Projects() {
  return (
    <Section id="projects" className="bg-muted/30">
      <div className="space-y-12">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight">ผลงานของเรา</h2>
          <p className="mt-4 text-muted-foreground">ตัวอย่างผลงานและโปรเจกต์ที่เราได้พัฒนา</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <Card key={i} className="flex flex-col hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle>{project.title}</CardTitle>
                <CardDescription className="line-clamp-2 mt-2">{project.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full" onClick={() => window.location.href=project.link}>
                  ดูรายละเอียด
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  )
}
