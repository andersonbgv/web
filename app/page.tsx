'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import Image from 'next/image';

const navItems = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Descargar', href: '#descarga' },
  { label: 'Características', href: '#caracteristicas' },
];

const features = [
  { title: 'Más de 400 himnos', description: 'Explora una vasta colección de himnos cristianos.', icon: '🎵' },
  { title: 'Audio instrumental', description: 'Reproduce pistas para cantar o ensayar.', icon: '🔊' },
  { title: 'Biblia Reina Valera', description: 'Consulta versículos sin salir de la app.', icon: '📖' },
  { title: 'Modo offline', description: 'Accede a todo sin conexión a internet.', icon: '📴' },
  { title: 'Favoritos y marcadores', description: 'Guarda himnos para acceder rápido.', icon: '⭐' },
  { title: 'Búsqueda inteligente', description: 'Filtra por letra, número o tema.', icon: '🔍' },
];

// Componente contador animado
function AnimatedCounter({ start, end, duration = 2 }) {
  const count = useMotionValue(start);
  const rounded = useTransform(count, latest => Math.floor(latest));
  const [display, setDisplay] = useState(start);

  useEffect(() => {
    const controls = animate(count, end, { duration });
    const unsubscribe = rounded.on('change', v => setDisplay(v));
    return () => {
      controls.stop();
      unsubscribe();
    };
  }, [count, end, duration, rounded]);

  return (
    <p className="text-sm text-gray-700 dark:text-gray-300 mt-3">
      <span className="text-lg font-bold text-green-600 dark:text-green-400">{display.toLocaleString()}</span> descargas realizadas
    </p>
  );
}

export default function HomePage() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  return (
    <main className="font-sans bg-white dark:bg-gray-950 text-gray-900 dark:text-white scroll-smooth">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 py-4 px-6 flex justify-between items-center border-b bg-white dark:bg-gray-950 border-gray-200 dark:border-gray-800 shadow-sm">
        <div className="flex items-center gap-3">
          <Image src="/icono.png" width={40} height={40} className="rounded-full" alt="Himnario GYD" />
          <span className="text-xl font-bold">Himnario GYD</span>
        </div>
        <div className="flex gap-5 items-center text-sm">
          {navItems.map((item) => (
            <a key={item.label} href={item.href} className="hover:text-green-500 font-medium transition-all">
              {item.label}
            </a>
          ))}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="text-xs px-3 py-1 border border-gray-400 dark:border-white rounded transition"
          >
            {darkMode ? '☀ Claro' : '🌙 Oscuro'}
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section
        id="inicio"
        className="min-h-screen pt-28 pb-16 px-6 flex flex-col-reverse md:flex-row items-center justify-center text-center md:text-left"
      >
        <div className="w-full md:w-1/2 flex justify-center mt-10 md:mt-0">
          <motion.img
            src="/ilustracion-himnos.png"
            alt="Ilustración Himnario"
            className="w-[280px] md:w-[360px]"
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          />
        </div>
        <div className="w-full md:w-1/2 max-w-xl">
          <h1 className="text-3xl md:text-4xl font-bold mb-5 leading-snug">
            ¡La forma más sencilla y gratuita de cantar a Dios!
          </h1>
          <p className="text-base md:text-lg text-gray-600 dark:text-gray-300 mb-6">
            Más de 400 himnos, pistas instrumentales, Biblia integrada, y todo sin conexión a internet.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="/himnario.apk"
              download
              className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-full shadow-md transition"
            >
              DESCARGAR AHORA
            </a>
            <a
              href="#caracteristicas"
              className="border border-gray-300 dark:border-gray-600 text-blue-500 font-semibold py-3 px-6 rounded-full transition hover:shadow"
            >
              VER FUNCIONES
            </a>
          </div>
        </div>
      </section>

{/* Sección de descarga dividida en columnas */}
<section id="descarga" className="py-20 px-6 bg-gray-100 dark:bg-gray-900">
  <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
    
    {/* Lado izquierdo: Imagen o futuro video */}
    <div className="text-center md:text-left">
      <motion.img
        src="/tutorial-instalacion.png"
        alt="Tutorial de instalación"
        className="w-full max-w-md mx-auto md:mx-0 rounded-2xl shadow-xl"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      />
      <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
        Aprende cómo instalar correctamente el APK en tu celular Android.
      </p>
    </div>

    {/* Lado derecho: Botón, contador y QR */}
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-6">Descarga Gratis</h2>

      <motion.a
        href="/himnario.apk"
        download
        whileHover={{ scale: 1.05 }}
        className="inline-block bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-7 rounded-full shadow-lg"
      >
        Descargar APK
      </motion.a>

      <AnimatedCounter start={2450} end={2500} duration={3} />

      <div className="mt-6">
        <Image
          src="/qr.png"
          alt="QR descarga"
          width={130}
          height={130}
          className="mx-auto bg-white p-2 rounded-xl shadow"
        />
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-3">
          Escanea desde tu celular y habilita “fuentes desconocidas”.
        </p>
      </div>
    </div>
  </div>
</section>

      {/* Características */}
      <section id="caracteristicas" className="py-20 px-6">
        <h2 className="text-3xl font-bold text-center mb-12">Características Destacadas</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.03 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 shadow-lg"
            >
              <div className="text-4xl mb-2">{item.icon}</div>
              <h3 className="text-lg font-semibold mb-1">{item.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
    <footer className="w-full border-t border-gray-300 dark:border-gray-800 py-6">
  <div className="max-w-6xl mx-auto px-4 text-center text-sm text-gray-500 dark:text-gray-400">
    © {new Date().getFullYear()} Himnario GYD — Desarrollado por{' '}
    <span className="text-gray-800 dark:text-white font-semibold">Anderson Giron Villegas</span>
  </div>
</footer>

    </main>
  );
}
