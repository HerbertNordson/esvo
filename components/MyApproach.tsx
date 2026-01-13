export default function MyApproach() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border-2 border-transparent bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-orange-500/10">
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
              {/* Left Section - Text */}
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  Minha Abordagem
                </h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Acredito que comunicação eficaz é aquela que une criatividade, estratégia e autenticidade. Com uma personalidade extrovertida e divertida, trago energia e inovação para cada projeto, sempre mantendo a responsabilidade e o compromisso com resultados excepcionais.
                </p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-3">
                  <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                    Criativa
                  </span>
                  <span className="px-4 py-2 bg-pink-100 text-pink-700 rounded-full text-sm font-medium">
                    Estratégica
                  </span>
                  <span className="px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-medium">
                    Responsável
                  </span>
                  <span className="px-4 py-2 bg-yellow-100 text-yellow-700 rounded-full text-sm font-medium">
                    Extrovertida
                  </span>
                </div>
              </div>

              {/* Right Section - Statistics */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
                  <div className="text-4xl md:text-5xl font-bold mb-2">50+</div>
                  <div className="text-sm md:text-base opacity-90">Projetos</div>
                </div>
                <div className="bg-gradient-to-br from-orange-400 to-orange-500 rounded-2xl p-6 text-white shadow-lg">
                  <div className="text-4xl md:text-5xl font-bold mb-2">10+</div>
                  <div className="text-sm md:text-base opacity-90">Anos</div>
                </div>
                <div className="bg-gradient-to-br from-cyan-500 to-teal-500 rounded-2xl p-6 text-white shadow-lg">
                  <div className="text-4xl md:text-5xl font-bold mb-2">30+</div>
                  <div className="text-sm md:text-base opacity-90">Clientes</div>
                </div>
                <div className="bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl p-6 text-white shadow-lg">
                  <div className="text-4xl md:text-5xl font-bold mb-2">100%</div>
                  <div className="text-sm md:text-base opacity-90">Dedicação</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

