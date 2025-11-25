export default function QueHacemos() {
  return (
    <div className="bg-white dark:bg-gray-900 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-base text-primary font-semibold tracking-wide uppercase">Nuestros Pilares</h2>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
            ¿Qué Hacemos?
          </h1>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 dark:text-gray-400 lg:mx-auto">
            Nuestra labor se centra en cuatro ejes fundamentales para transformar la realidad de los animales en Colombia.
          </p>
        </div>

        <div className="space-y-24">
          {/* 1. Salud Animal */}
          <div className="lg:grid lg:grid-cols-2 lg:gap-16">
            <div>
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-white mb-6">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-3xl font-extrabold text-gray-900 dark:text-white">1. Salud Animal</h3>
              <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
                Animal Voices lleva brigadas gratuitas de salud y bienestar animal a las zonas más pobres de Colombia.
              </p>
              <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
                Hambre, indiferencia, maltrato, son solo algunas de las situaciones que deben vivir día a día perros y gatos en toda Colombia, sin contar las infecciones y enfermedades de alto riesgo que llevan a cientos de perros y gatos a muertes lentas y dolorosas.
              </p>
              <p className="mt-4 text-lg font-medium text-primary">
                Nuestra fundación ha brindado asistencia veterinaria a más de 7.450 perros y gatos. Con tu donación Animal Voices puede continuar con esta gran misión de salvar vidas en las zonas más vulnerables y apartadas.
              </p>
            </div>
            <div className="mt-10 lg:mt-0 relative lg:h-full">
               <div className="bg-gray-200 dark:bg-gray-800 rounded-xl overflow-hidden shadow-xl flex items-center justify-center w-full aspect-video lg:aspect-auto lg:h-full">
                  <iframe 
                    width="100%" 
                    height="315" 
                    src="https://www.youtube.com/embed/I-jW6vhHbmc" 
                    title="YouTube video player" 
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                    className="w-full h-full"
                  ></iframe>
               </div>
            </div>
          </div>

          {/* 2. Esterilizaciones */}
          <div className="lg:grid lg:grid-cols-2 lg:gap-16">
             <div className="lg:order-2">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-white mb-6">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z" />
                </svg>
              </div>
              <h3 className="text-3xl font-extrabold text-gray-900 dark:text-white">2. Esterilizaciones</h3>
              <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
                La sobrepoblación de animales trae múltiples camadas no deseadas que como consecuencia son sacrificadas, una práctica desalmada que se realiza a lo largo de toda Colombia. Los que logran sobrevivir a este horror, viven en condiciones inhumanas que incluyen hambre, dolor y muerte.
              </p>
              <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
                Animal Voices ofrece brigadas de esterilización gratuita en toda Colombia, centrándose principalmente en las zonas más pobres y remotas. Esterilizar es un acto de humanidad, es la única solución real a la sobrepoblación de animales en condición de abandono.
              </p>
              <p className="mt-4 text-lg font-medium text-primary">
                4.037 perros y gatos han sido esterilizados, gracias a nuestra labor como fundación.
              </p>
            </div>
            <div className="mt-10 lg:mt-0 lg:order-1 relative lg:h-full">
               <div className="bg-gray-200 dark:bg-gray-800 rounded-xl overflow-hidden shadow-xl flex items-center justify-center w-full aspect-video lg:aspect-auto lg:h-full">
                  <iframe 
                    width="100%" 
                    height="315" 
                    src="https://www.youtube.com/embed/82wqYZIi1k0" 
                    title="YouTube video player" 
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                    className="w-full h-full"
                  ></iframe>
               </div>
            </div>
          </div>

          {/* 3. Brigadas de alimentación */}
          <div className="lg:grid lg:grid-cols-2 lg:gap-16">
            <div>
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-white mb-6">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-3xl font-extrabold text-gray-900 dark:text-white">3. Brigadas de alimentación</h3>
              <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
                Con nuestras brigadas aseguramos la alimentación de perros y gatos en estado de desnutrición que viven en las calles.
              </p>
              <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
                Lograr una adecuada nutrición en perros y gatos abandonados en las calles es uno de los mayores desafíos en Colombia; miles de ellos hambrientos hurgan en las basuras, comen alimentos podridos, espinas de pescado, piedras, poniendo así en riesgo su vida, por no tener una fuente de alimento garantizada.
              </p>
              <p className="mt-4 text-lg font-medium text-primary">
                Hemos alimentado a 30.897 perros y gatos, gracias a sus generosos aportes.
              </p>
            </div>
            <div className="mt-10 lg:mt-0 relative lg:h-full">
               <div className="bg-gray-200 dark:bg-gray-800 rounded-xl overflow-hidden shadow-xl flex items-center justify-center w-full aspect-video lg:aspect-auto lg:h-full">
                  <iframe 
                    width="100%" 
                    height="315" 
                    src="https://www.youtube.com/embed/V0fKXupDx2M" 
                    title="YouTube video player" 
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                    className="w-full h-full"
                  ></iframe>
               </div>
            </div>
          </div>

          {/* 4. Educación */}
          <div className="lg:grid lg:grid-cols-2 lg:gap-16">
             <div className="lg:order-2">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-white mb-6">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-3xl font-extrabold text-gray-900 dark:text-white">4. Educación</h3>
              <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
                La educación es la base de nuestro trabajo; es la clave para resolver la sobrepoblación de animales abandonados. Somos conscientes que educando al ser humano, lograremos una sociedad más humana con los que no tienen voz, una en la que comprendan y practiquen la tenencia responsable de perros y gatos.
              </p>
              <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
                Animal Voices utiliza sus redes sociales para educar al público y ayudar a resolver las inquietudes que surgen del convivir día a día con perros y gatos, para que puedan tener una convivencia armoniosa y así reducir los casos de abandono. Desde entrevistas televisivas, conversatorios, hasta la creación de programas educativos para niños, niñas y adultos sobre crueldad animal y respeto por la vida silvestre, son algunas de nuestras acciones para educar a la sociedad.
              </p>
            </div>
            <div className="mt-10 lg:mt-0 lg:order-1 relative lg:h-full">
               <div className="bg-gray-200 dark:bg-gray-800 rounded-xl overflow-hidden shadow-xl flex items-center justify-center w-full aspect-video lg:aspect-auto lg:h-full">
                  <iframe 
                    width="100%" 
                    height="315" 
                    src="https://www.youtube.com/embed/gSOrFzBp0Ck" 
                    title="YouTube video player" 
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                    className="w-full h-full"
                  ></iframe>
               </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
