import { Hero } from "@/components/home/Hero"
import { About } from "@/components/home/About"
import { Skills } from "@/components/home/Skills"
import { Projects } from "@/components/home/Projects"
import { Social } from "@/components/home/Social"
import { Contact } from "@/components/home/Contact"

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Social />
      <Contact />
    </>
  )
}
