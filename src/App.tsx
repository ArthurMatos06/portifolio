import { Background } from '@/components/Background'
import { CustomCursor } from '@/components/CustomCursor'
import { LenisProvider } from '@/components/LenisProvider'
import { ScrollProgress } from '@/components/ScrollProgress'
import { Spotlight } from '@/components/Spotlight'
import { About } from '@/components/sections/About'
import { Contact } from '@/components/sections/Contact'
import { Footer } from '@/components/sections/Footer'
import { Hero } from '@/components/sections/Hero'
import { Navbar } from '@/components/sections/Navbar'
import { Projects } from '@/components/sections/Projects'
import { Skills } from '@/components/sections/Skills'

function App() {
  return (
    <LenisProvider>
      <CustomCursor />
      <Background />
      <Spotlight />
      <ScrollProgress />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </LenisProvider>
  )
}

export default App
