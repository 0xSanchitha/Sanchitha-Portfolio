import { Routes, Route } from 'react-router-dom'
import Home from '@/pages/Home'
import Projects from '@/pages/Projects'
import About from '@/pages/About'
import Journey from '@/pages/Journey'
import Contact from '@/pages/Contact'
import Navbar from '@/components/layout/Navbar'

function App() {
  return (
    <>
      {/* The header is here once, so every page gets it */}
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/about" element={<About />} />
        <Route path="/journey" element={<Journey />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  )
}

export default App
