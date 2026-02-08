'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function Menupreview() {
  const [imagenActual, setImagenActual] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          Menú de Comida Japonesa
        </h1>
        
        <div className="flex justify-center gap-4 mb-12">
          <button 
            onClick={() => setImagenActual('sushi')}
            className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105"
          >
             Sushi
          </button>
          
          <button 
            onClick={() => setImagenActual('ramen')}
            className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105"
          >
             Ramen
          </button>
        </div>
        
        <div className="flex justify-center">
          {imagenActual === 'sushi' && (
            <div className="animate-fadeIn">
              <Image 
                src="/SushiHeros.png" 
                alt="Sushi"
                width={600}
                height={400}
                className="rounded-xl shadow-2xl object-cover"
                priority
              />
            </div>
          )}
          
          {imagenActual === 'ramen' && (
            <div className="animate-fadeIn">
              <Image 
                src="/sushiHeros.png" 
                alt="Ramen"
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