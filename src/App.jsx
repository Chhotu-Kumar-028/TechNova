import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'

import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Courses from './pages/Courses'
import Pricing from './pages/Pricing'
import WebDevelopment from './pages/WebDevelopment'
import DigitalMarketing from './pages/DigitalMarketing'
import EthicalHacking from './pages/EthicalHacking'
import Enroll from './pages/Enroll'
import Analysis from './pages/Analysis'
import Marketing from './pages/Marketing'
import Commerce from './pages/Commerce'
import Insight from './pages/Insight'
import Documentation from './pages/Documentation'
import Guides from './pages/Guides'
import ApiStats from './pages/ApiStats'
import Blog from './pages/Blog'
import Jobs from './pages/Jobs'
import Press from './pages/Press'
import Careers from './pages/Careers'
import NotFound from './pages/NotFound'

const App = () => {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/web-development" element={<WebDevelopment />} />
        <Route path="/digital-marketing" element={<DigitalMarketing />} />
        <Route path="/ethical-hacking" element={<EthicalHacking />} />
        <Route path="/enroll" element={<Enroll />} />
        <Route path="/analysis" element={<Analysis />} />
        <Route path="/marketing" element={<Marketing />} />
        <Route path="/commerce" element={<Commerce />} />
        <Route path="/insight" element={<Insight />} />
        <Route path="/documentation" element={<Documentation />} />
        <Route path="/guides" element={<Guides />} />
        <Route path="/api-stats" element={<ApiStats />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/press" element={<Press />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App
