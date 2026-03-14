'use client'

import { useState } from 'react'
import Image from 'next/image'


interface Menu {
  imagenActual: string | null
  precio: number,
  title: string
}

const Menu: Menu[] = [
  {
    imagenActual: 'sushi',
    precio: 10,
    title: 'Sushi'
  },
  {
    imagenActual: 'ramen',
    precio: 15,
    title: 'Ramen'
  },
  {
    imagenActual: 'mochi',
    precio: 15,
    title: 'Mochi'
  }
]

export default function Menupreview() {
  const [imagenActual, setImagenActual] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-red-500 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-100 mb-8">
          Menú de Comida Japonesa
        </h1>

        <div className="flex justify-center flex-wrap gap-4 mb-12">
          <button
            onClick={() => setImagenActual('sushi')}
            className="bg-transparent hover:bg-red-600 text-white font-semibold py-3 px-8 rounded-3xl  border-2 border-white shadow-md transition duration-300 ease-in-out transform hover:scale-105"
          >
            Sushi
          </button>

          <button
            onClick={() => setImagenActual('ramen')}
            className="bg-transparent hover:bg-red-600 text-white font-semibold py-3 px-8 rounded-3xl  border-2 border-white shadow-md transition duration-300 ease-in-out transform hover:scale-105"
          >
            Ramen
          </button>

          <button
            onClick={() => setImagenActual('debidas')}
            className="bg-transparent hover:bg-red-600 text-white font-semibold py-3 px-8 rounded-3xl  border-2 border-white shadow-md transition duration-300 ease-in-out transform hover:scale-105"
          >
            Debidas
          </button>

          <button
            onClick={() => setImagenActual('dulces')}
            className="bg-transparent hover:bg-red-600 text-white font-semibold py-3 px-8 rounded-3xl border-2 border-white shadow-md transition duration-300 ease-in-out transform hover:scale-105"
          >
            Dulces
          </button>
        </div>

        <div className="flex justify-center">
          {imagenActual === 'sushi' && (
            <div className="animate-fadeIn border-2 rounded-4xl border-white">
              <Image
                src="/SushiHeros.png"
                alt="Sushi"
                width={600}
                height={400}
                className="rounded-xl shadow-2xl object-cover "
                priority
              />
            </div>
          )}

          {imagenActual === 'ramen' && (
            <div className="animate-fadeIn">
              <Image
                src="/menu/ramen.png"
                alt="Ramen"
                width={600}
                height={400}
                className="rounded-xl shadow-2xl object-cover"
                priority
              />
            </div>
          )}
          {imagenActual === 'dulces' && (
            <div className="animate-fadeIn">
              <Image
                src="/menu/mochi.png"
                alt="mochi"
                width={600}
                height={400}
                className="rounded-xl shadow-2xl object-cover"
                priority
              />
            </div>
          )}
          {imagenActual === 'debidas' && (
            <div className="animate-fadeIn">
              <Image
                src="/menu/sake.png"
                alt="sake"
                width={600}
                height={400}
                className="rounded-xl shadow-2xl object-cover"
                priority
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}