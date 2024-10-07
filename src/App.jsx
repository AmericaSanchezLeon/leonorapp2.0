import { useState, hooks } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

import './App.css'
import Lobby from './components/Lobby'
import Cocina from './components/Cocina'
import Comedor from './components/Comedor'
import Biblioteca from './components/Biblioteca'
import Proyecto from './components/Proyecto'
import Navbar from './components/Navbar';


function App() {

  return (
    <>      
    <BrowserRouter>
      <Routes>
        <Route path="/cocina" element={<Cocina />} />
        <Route path="/comedor" element={<Comedor />} />
        <Route path="/" element={<Lobby />} />
        <Route path="/biblioteca" element={<Biblioteca />} />
        <Route path="/proyecto" element={<Proyecto />} />
      </Routes>
      <Navbar />
    </BrowserRouter>
    </>
  )
}

export default App
