export default function Portfolio() {
  const projects = [
    {
      title: "Assessoria de Imprensa",
      description: "Produção de releases e gestão de relacionamento com veículos de comunicação para ONG ambiental.",
      tags: ["Jornalismo", "Redação"],
      tagColors: ["bg-pink-100 text-pink-700", "bg-pink-100 text-pink-700"],
      imageBg: "bg-gray-200",
    },
    {
      title: "Website Institucional",
      description: "Design e conteúdo para site institucional de escritório de advocacia, focado em conversão.",
      tags: ["Web Design", "UX/UI"],
      tagColors: ["bg-yellow-100 text-yellow-700", "bg-yellow-100 text-yellow-700"],
      imageBg: "bg-gradient-to-br from-purple-400 via-pink-400 to-orange-400",
    },
    {
      title: "Campanha de Email",
      description: "Estratégia e criação de campanha de email marketing para e-commerce, com taxa de abertura de 45%.",
      tags: ["Email Marketing", "Copywriting"],
      tagColors: ["bg-cyan-100 text-cyan-700", "bg-cyan-100 text-cyan-700"],
      imageBg: "bg-gradient-to-br from-red-500 to-orange-500",
    },
    {
      title: "Revista Corporativa",
      description: "Desenvolvimento editorial completo para empresa multinacional, incluindo redação e design gráfico.",
      tags: ["Editorial", "Design"],
      tagColors: ["bg-purple-100 text-purple-700", "bg-pink-100 text-pink-700"],
      imageBg: "bg-white border-2 border-gray-200",
    },
    {
      title: "Gestão de Redes Sociais",
      description: "Planejamento estratégico e criação de conteúdo para marca de moda, aumentando engajamento em 300%.",
      tags: ["Social Media", "Estratégia"],
      tagColors: ["bg-orange-100 text-orange-700", "bg-yellow-100 text-yellow-700"],
      imageBg: "bg-gray-800",
    },
    {
      title: "Identidade Visual",
      description: "Criação completa de identidade visual para startup de tecnologia, do conceito à aplicação.",
      tags: ["Branding", "Identidade"],
      tagColors: ["bg-teal-100 text-teal-700", "bg-cyan-100 text-cyan-700"],
      imageBg: "bg-gray-800",
    },
  ];

  return (
    <section id="portfolio" className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Portfólio
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Projetos que contam histórias e geram resultados
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className={`${project.imageBg} h-48 flex items-center justify-center`}>
                <div className="text-center text-gray-400">
                  <svg className="w-16 h-16 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className={`px-3 py-1 rounded-full text-xs font-medium ${project.tagColors[tagIndex] || project.tagColors[0]}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {project.description}
                </p>
                <button className="text-purple-600 font-medium hover:text-purple-700 inline-flex items-center gap-1">
                  Ver projeto
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

