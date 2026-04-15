# TODO — Portfolio "นัก dev ฝึกหัด"

แผนงานสร้าง Portfolio Website สำหรับเพจ **นัก dev ฝึกหัด**
โทนสี: น้ำเงิน-ขาว มินิมอล | Tech: Next.js 16 + TypeScript + Tailwind CSS

---

## Phase 1: Project Setup

- [ ] สร้างโปรเจกต์ Next.js 16 (App Router) ด้วย TypeScript strict mode + Tailwind CSS
- [ ] ตั้งค่า folder structure ตาม Architecture ที่กำหนด
  - `app/` — routes & server components
  - `components/ui/` — design-system primitives (Button, Card, etc.)
  - `components/` — shared components (Header, Navbar, Footer, etc.)
  - `pages/` — main pages
  - `lib/` — utilities & API helpers
  - `types/` — shared TypeScript interfaces
  - `hooks/` — custom hooks
- [ ] ตั้งค่า ESLint + TypeScript strict mode
- [ ] ตั้งค่า Tailwind theme (สีน้ำเงิน-ขาว, มินิมอล)

---

## Phase 2: Design System & UI Primitives

- [ ] สร้าง Tailwind config กำหนด color palette (น้ำเงิน-ขาว-เทา)
- [ ] สร้าง `components/ui/Button` — รองรับ hover, focus, disabled states
- [ ] สร้าง `components/ui/Card` — สำหรับแสดง project / content
- [ ] สร้าง `components/ui/Badge` — สำหรับ tags, skills
- [ ] สร้าง `components/ui/Section` — wrapper สำหรับแต่ละ section
- [ ] ตรวจสอบ Responsive ทุก component

---

## Phase 3: Layout & Navigation

- [ ] สร้าง `components/Navbar` — navigation bar (responsive + mobile menu)
- [ ] สร้าง `components/Header` — site header
- [ ] สร้าง `components/Footer` — site footer
- [ ] สร้าง Root Layout (`app/layout.tsx`) — ประกอบ Navbar + Footer
- [ ] ตรวจสอบ interactive elements มี hover, focus states ครบ

---

## Phase 4: Main Pages / Sections

### 4.1 Hero Section
- [ ] สร้าง Hero Section — แนะนำตัว "นัก dev ฝึกหัด"
- [ ] แสดงข้อมูล: โปรแกรมเมอร์ 5 ปี+, เพจ Facebook 1.6k+ followers
- [ ] แสดงข้อมูล: เพจเกี่ยวกับความรู้ dev และการใช้งาน AI
- [ ] ใส่ CTA (เช่น ติดต่องาน, ดูผลงาน)

### 4.2 About Section
- [ ] สร้าง About Section — เกี่ยวกับตัวเอง / เพจ
- [ ] แสดงจุดเด่น: เหมาะกับทุกคน ทุกเพศ ทุกวัย

### 4.3 Skills / Tech Stack Section
- [ ] สร้าง Skills Section — แสดง tech stack & ทักษะต่างๆ
- [ ] ใช้ Badge / Icon แสดง skill แต่ละตัว

### 4.4 Projects / Portfolio Section
- [ ] สร้าง Projects Section — แสดงผลงาน
- [ ] ใช้ Card component แสดงแต่ละ project
- [ ] รองรับ link ไปยัง project detail / demo

### 4.5 Facebook Page / Social Section
- [ ] สร้าง Social Section — link ไปยังเพจ Facebook "นัก dev ฝึกหัด"
- [ ] แสดง highlight content จากเพจ (ถ้ามี)

### 4.6 Contact Section
- [ ] สร้าง Contact Section — ช่องทางติดต่อ
- [ ] Form ติดต่อ (scannable, mobile-friendly)
- [ ] Social links

---

## Phase 5: Images & Assets

- [ ] ใช้ `next/image` ทุกจุดที่มีรูปภาพ พร้อม proper aspect ratios
- [ ] เตรียม/สร้างรูปภาพที่จำเป็น (avatar, project thumbnails, etc.)

---

## Phase 6: Responsive & Polish

- [ ] ตรวจสอบ Responsive ทุกหน้า (Mobile / Tablet / Desktop)
- [ ] ตรวจสอบ hover, focus, disabled states ทุก interactive element
- [ ] เพิ่ม micro-animations / transitions ให้ดูมินิมอลแต่ premium
- [ ] ตรวจสอบ SEO: title, meta description, heading hierarchy, semantic HTML

---

## Phase 7: Testing & Quality

- [ ] รัน TypeScript typecheck — ไม่มี error
- [ ] รัน ESLint — ไม่มี warning/error
- [ ] เขียน Unit tests สำหรับ main features/functions
- [ ] ตรวจสอบ empty, loading, error states สำหรับ data-driven UI
- [ ] ตรวจสอบไม่มี dead code หรือ commented-out blocks
- [ ] ตรวจสอบไม่ใช้ `any` ใน TypeScript
- [ ] ตรวจสอบทุก component ไม่เกิน 200 บรรทัด

---

## Rules Checklist (ใช้ตรวจสอบตลอดการทำงาน)

- [ ] ใช้ Tailwind utilities เท่านั้น — ไม่มี custom CSS files
- [ ] Named exports only (ยกเว้น Next.js route files)
- [ ] async/await เท่านั้น — ไม่ใช้ .then()
- [ ] Descriptive variable names — ไม่ย่อ (qty → quantity)
- [ ] ตรวจสอบ shared component ก่อนสร้างใหม่ — ลด duplicate
- [ ] แก้ไข component เดิมแทนการสร้างตัวใหม่ที่คล้ายกัน
- [ ] API calls อยู่ใน api/ หรือ server actions เท่านั้น
- [ ] ไม่ใส่ side effects ใน presentational components
