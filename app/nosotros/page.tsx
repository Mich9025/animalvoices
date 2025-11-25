export default function Nosotros() {
  return (
    <div className="bg-white dark:bg-gray-900 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h2 className="text-base text-primary font-semibold tracking-wide uppercase">Sobre Nosotros</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Dedicados al bienestar animal
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 dark:text-gray-400 lg:mx-auto">
            Animal Voices nació con la misión de dar voz a quienes no la tienen. Somos un equipo apasionado por la protección y el cuidado de los animales.
          </p>
        </div>

        <div className="mt-16">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="relative h-64 md:h-auto bg-gray-200 dark:bg-gray-800 rounded-lg overflow-hidden flex items-center justify-center">
               {/* Placeholder for About Image */}
               <span className="text-gray-400 dark:text-gray-500 font-medium">[Imagen: Equipo trabajando]</span>
            </div>
            <div className="flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Nuestra Historia</h3>
              <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
                Desde 2020, hemos trabajado incansablemente para conectar animales necesitados con hogares amorosos. A través de campañas de educación y colaboración con refugios locales, hemos logrado impactar la vida de miles de mascotas.
              </p>
              <h3 className="mt-8 text-2xl font-bold text-gray-900 dark:text-white">Nuestros Valores</h3>
              <ul className="mt-4 list-disc list-inside text-lg text-gray-500 dark:text-gray-400">
                <li>Empatía y compasión</li>
                <li>Responsabilidad y transparencia</li>
                <li>Educación continua</li>
                <li>Comunidad y colaboración</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
