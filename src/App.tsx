import { Sidebar } from './components/Sidebar'
import { ui } from './data/content'
import { useReadingProgress } from './hooks/useReadingProgress'
import { Contact } from './sections/Contact'
import { Education } from './sections/Education'
import { Home } from './sections/Home'
import { MyStory } from './sections/MyStory'
import { PersonalQualities } from './sections/PersonalQualities'
import { Projects } from './sections/Projects'
import { Skills } from './sections/Skills'

function App() {
  const { activeId, progress } = useReadingProgress()

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-forest focus:px-4 focus:py-3 focus:text-[10px] focus:font-semibold focus:uppercase focus:tracking-[0.2em] focus:text-paper"
      >
        {ui.skipToContent}
      </a>

      <Sidebar activeId={activeId} progress={progress} />

      <main
        id="main"
        tabIndex={-1}
        className="pt-16 focus:outline-none md:pl-[290px] md:pt-0"
      >
        <Home />
        <MyStory />
        <Education />
        <Skills />
        <Projects />
        <PersonalQualities />
        <Contact />
      </main>
    </>
  )
}

export default App
