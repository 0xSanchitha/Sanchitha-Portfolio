import { Routes, Route } from 'react-router-dom'
import Home from '@/pages/Home'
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
        {/* Home and Projects are one scrolling page, so it is never rebuilt between them */}
        <Route element={<Home />}>
          <Route path="/" element={null} />
          <Route path="/projects" element={null} />
        </Route>
        <Route path="/about" element={<About />} />
        <Route path="/journey" element={<Journey />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  )
}

export default App
