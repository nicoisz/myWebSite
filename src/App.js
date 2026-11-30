import './App.css'
import { LanguageProvider } from './i18n/LanguageContext'
import Scene from './components/scene/Scene'
import Navigation from './components/ui/Navigation'
import HeroSection from './components/sections/HeroSection'
import AboutSection from './components/sections/AboutSection'
import TechSection from './components/sections/TechSection'
import ProjectsSection from './components/sections/ProjectsSection'
import ContactSection from './components/sections/ContactSection'

function App() {
  return (
    <LanguageProvider>
      <div className="app">
        <Navigation />
        <Scene />
        <main className="scroll-container" id="scroll-container">
          <HeroSection />
          <AboutSection />
          <TechSection />
          <ProjectsSection />
          <ContactSection />
        </main>
      </div>
    </LanguageProvider>
  )
}

export default App
