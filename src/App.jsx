import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Detect from './pages/Detect'

export default function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Routes>
          {/* Landing route goes directly to Detect */}
          <Route path="/" element={<Detect />} />
          <Route path="/detect" element={<Detect />} />
        </Routes>
      </main>
    </div>
  )
}
