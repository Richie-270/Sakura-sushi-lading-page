import React from 'react'
import Image from 'next/image'

export default function Hero() {
    return (
        <section id="home" className="w-full bg-red-500 pt-17">
            <div className="flex justify-center items-start">
                <Image
                    src="/SushiHeros.png"
                    alt="sushihero"
                    width={5500}
                    height={5500}
                    className="h-50 w-[35w-87.5-[300px] md:w-125 lg:h-100 lg:w-175 xl:h-125 xl:w-200" 
                />
            </div>
            <div className="w-full bg-red-500 pt-4 pb-10 md:pt-6 md:pb-12 lg:pt-4 lg:pb-10">
                <div className="flex flex-col justify-center items-center text-center px-4">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 drop-shadow-lg">
                        Bienvenido a Sakura Sushi
                    </h1>
                    <p className="text-base sm:text-lg md:text-xl text-white mb-6 md:mb-8 max-w-2xl drop-shadow-lg px-4">
                        Experimenta la auténtica gastronomía japonesa con ingredientes frescos
                        importados directamente de Japón
                    </p>
                    <button className="bg-transparent border-2 border-white text-white px-6 md:px-8 py-2 md:py-3 rounded-lg text-base md:text-lg font-semibold hover:bg-white hover:text-black hover:border-red-700 transition-all duration-300">
                        Ver Menú
                    </button>
                </div>
            </div>
        </section>
    );
}