import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import FloatingButtons from './components/FloatingButtons'
import ScrollToTop from './components/ScrollToTop'
import useScrollReveal from './hooks/useScrollReveal'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ProductsServicesPage from './pages/ProductsServicesPage'

function App() {
  const { pathname } = useLocation()
  // Re-observe [data-reveal] elements whenever the route (page) changes.
  const scopeRef = useScrollReveal([pathname])

  return (
    <div ref={scopeRef} className="min-h-screen bg-base text-white">
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/products" element={<ProductsServicesPage />} />
          <Route path="/products/:slug" element={<ProductsServicesPage />} />
        </Routes>
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  )
}

export default App
