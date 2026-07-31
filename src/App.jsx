import { Routes, Route } from 'react-router-dom'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import MobileCTA from './components/layout/MobileCTA'
import Home from './pages/Home'
import About from './pages/About'
import ComingSoon from './pages/ComingSoon'

export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 pb-16 lg:pb-0">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<ComingSoon label="Contact" />} />
          <Route path="/testimonials" element={<ComingSoon label="Testimonials" />} />
          <Route path="/insights" element={<ComingSoon label="Insights" />} />
          <Route path="/insights/:slug" element={<ComingSoon label="This Article" />} />
          <Route path="/practice-areas/:slug" element={<ComingSoon label="This Practice Area" />} />
          <Route path="*" element={<ComingSoon label="This Page" />} />
        </Routes>
      </main>
      <Footer />
      <MobileCTA />
    </div>
  )
}