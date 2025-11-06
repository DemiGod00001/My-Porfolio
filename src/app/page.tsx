import Navigation from './components/Navigation'
import Hero from './components/Hero'
import Projects from './components/Project'
import Skills from './components/Skills'
import About from './components/About'
import Contact from './components/Contact'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <Projects />
      <Skills />
      <About />
      <Contact />
    </div>
  );
}
