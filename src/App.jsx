import { lazy, Suspense } from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { MotionConfig } from "framer-motion"
import { useLenis } from "./lib/useLenis"
import Background from "./components/Background"
import ScrollProgress from "./components/ScrollProgress"
import CustomCursor from "./components/CustomCursor"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import ServiceDetail from "./pages/ServiceDetail"

const VoiceAssistant = lazy(() => import("./components/VoiceAssistant"))

function App() {
  useLenis()

  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <CustomCursor />
        <ScrollProgress />
        <Background />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
        </Routes>
        <Footer />
        <Suspense fallback={null}>
          <VoiceAssistant />
        </Suspense>
      </MotionConfig>
    </BrowserRouter>
  )
}

export default App
