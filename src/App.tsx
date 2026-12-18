import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Vision from './pages/Vision'
import Architecture from './pages/Architecture'
import Principles from './pages/Principles'
import Roadmap from './pages/Roadmap'
import Docs from './pages/Docs'
import './App.css'

function App() {
  return (
    <BrowserRouter basename="/ofn-website">
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="vision" element={<Vision />} />
          <Route path="architecture" element={<Architecture />} />
          <Route path="principles" element={<Principles />} />
          <Route path="roadmap" element={<Roadmap />} />
          <Route path="docs" element={<Docs />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
