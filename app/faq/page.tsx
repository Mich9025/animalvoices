export default function FAQ() {
  const faqs = [
    {
      question: "¿Cómo puedo adoptar una mascota?",
      answer: "El proceso de adopción comienza llenando nuestro formulario en línea. Luego, coordinaremos una visita para que conozcas a la mascota y verifiquemos que sea el hogar adecuado.",
    },
    {
      question: "¿Aceptan donaciones?",
      answer: "¡Sí! Aceptamos donaciones monetarias y en especie (alimento, juguetes, mantas). Contáctanos para más detalles.",
    },
    {
      question: "¿Puedo ser voluntario?",
      answer: "Siempre buscamos manos amigas. Visita nuestra sección de contacto y envíanos un mensaje con tu interés en ser voluntario.",
    },
    {
      question: "¿Qué hago si encuentro un animal herido?",
      answer: "Te recomendamos contactar inmediatamente a las autoridades locales de protección animal o llevarlo al veterinario más cercano si es seguro hacerlo.",
    },
  ];

  return (
    <div className="bg-white dark:bg-gray-900 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Preguntas Frecuentes
          </h2>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 dark:text-gray-400 lg:mx-auto">
            Resolvemos tus dudas sobre adopción, cuidado y cómo ayudar.
          </p>
        </div>
        <div className="mt-12">
          <dl className="space-y-10 md:space-y-0 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-12">
            {faqs.map((faq) => (
              <div key={faq.question}>
                <dt className="text-lg leading-6 font-medium text-gray-900 dark:text-white">
                  {faq.question}
                </dt>
                <dd className="mt-2 text-base text-gray-500 dark:text-gray-400">
                  {faq.answer}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
