import * as React from "react"
import { Section } from "@/components/ui/Section"
import { Badge } from "@/components/ui/Badge"

const skills = [
  "Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", 
  "Express", "NestJS", "PostgreSQL", "MongoDB", "GraphQL", 
  "Docker", "AWS", "Git", "Figma", "UI/UX", "Prompt Engineering"
]

export function Skills() {
  return (
    <Section id="skills">
      <div className="flex flex-col items-center justify-center space-y-8 text-center bg-card rounded-2xl border border-border p-8 md:p-12 shadow-sm">
        <h2 className="text-3xl font-bold tracking-tight">ทักษะและความเชี่ยวชาญ</h2>
        <p className="max-w-[85%] text-muted-foreground">
          ประสบการณ์มากกว่า 5 ปี กับเครื่องมือและเทคโนโลยีที่หลากหลาย ครอบคลุมตั้งแต่ Frontend ไปจนถึง Backend Infrastructure
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-4">
          {skills.map((skill) => (
            <Badge key={skill} variant="secondary" className="px-4 py-1.5 text-sm">
              {skill}
            </Badge>
          ))}
        </div>
      </div>
    </Section>
  )
}
