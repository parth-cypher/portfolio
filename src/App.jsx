import { useEffect, useState } from 'react'
import LoadingScreen from './components/layout/LoadingScreen'
import MouseSpotlight from './components/layout/MouseSpotlight'
import ScrollProgress from './components/layout/ScrollProgress'
import ShowcaseFrame from './components/layout/ShowcaseFrame'
import SmoothScroll from './components/layout/SmoothScroll'
import Footer from './sections/Footer'
import Navbar from './sections/Navbar'
import Home from './pages/Home'

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [showcase, setShowcase] = useState(null)

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 1550)

    return () => window.clearTimeout(timer)
  }, [])

  return (
    <SmoothScroll>
      <div className="relative isolate min-h-screen overflow-hidden bg-[#ececec] text-[#17130e]">
        <LoadingScreen isVisible={isLoading} />
        <ShowcaseFrame showcase={showcase} onClose={() => setShowcase(null)} />
        <ScrollProgress />
        <div className="noise-layer" />
        <div className="relative z-10">
          <MouseSpotlight />
          <Navbar />
          <Home onOpenShowcase={setShowcase} />
          <Footer />
        </div>
      </div>
    </SmoothScroll>
  )
}

export default App
