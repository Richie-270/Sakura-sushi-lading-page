import React from 'react'

export default function Navbar() {
  return (
      <header className="fixed top-0 w-full bg-white shadow-md z-50">
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-red-600">🍣 Sakura Sushi</div>
          <ul className="hidden md:flex gap-8">
            <li><a href="#home" className="hover:text-red-600 transition">Inicio</a></li>
            <li><a href="#menu" className="hover:text-red-600 transition">Menú</a></li>
            <li><a href="#about" className="hover:text-red-600 transition">Sobre Nosotros</a></li>
            <li><a href="#contact" className="hover:text-red-600 transition">Contacto</a></li>
          </ul>
          <button className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition">
            Reservar
          </button>
        </nav>
      </header>
  )
}