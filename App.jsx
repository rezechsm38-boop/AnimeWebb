import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import MenuPage from './pages/MenuPage'
import ListsPage from './pages/ListsPage'
import ContactPage from './pages/ContactPage'
import WatchingPage from './pages/WatchingPage'

const App = () => {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<MenuPage />} />
        <Route path="/lists" element={<ListsPage />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* WATCH PAGE */}
        <Route path="/watch/:id" element={<WatchingPage />}/>
      </Routes>

      <Footer />
    </>
  )
}

export default App