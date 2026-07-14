import Pill from './pill'
import { FiGithub, FiExternalLink } from 'react-icons/fi'

/*
  PLANTILLA — edita este array con tus proyectos reales.
  El "id" de cada proyecto debe coincidir con el link del sidebar
  (p1, p2, p3...) para que el scroll a cada tarjeta funcione.
*/

const proyectos = [
  {
    id: "p1",
    titulo: "Nombre del proyecto 1",
    descripcion:
      "Descripción breve: qué problema resuelve el proyecto y cuál fue tu rol principal en su desarrollo.",
    tech: ["React", "Laravel", "Docker"],
    repo: "https://github.com/tu-usuario/proyecto-1",
    demo: "https://tu-proyecto-1.com",
  },
  {
    id: "p2",
    titulo: "Nombre del proyecto 2",
    descripcion:
      "Descripción breve: qué problema resuelve el proyecto y cuál fue tu rol principal en su desarrollo.",
    tech: ["Flutter", "Python"],
    repo: "https://github.com/tu-usuario/proyecto-2",
    demo: "",
  },
  {
    id: "p3",
    titulo: "Nombre del proyecto 3",
    descripcion:
      "Descripción breve: qué problema resuelve el proyecto y cuál fue tu rol principal en su desarrollo.",
    tech: ["JavaScript", "Git"],
    repo: "https://github.com/tu-usuario/proyecto-3",
    demo: "",
  },
  // 👉 si añades un proyecto p4, recuerda agregar también el link
  // en Sidebar.jsx dentro de la carpeta "Proyectos"
]

export default function Proyectos() {
  return (
    <section id="proyectos" className="py-24">
      <h2 className="text-5xl md:text-6xl font-bold text-black dark:text-gray-300 mb-14">
        Proyectos
      </h2>

      <div className="flex flex-col gap-8">
        {proyectos.map((proyecto) => (
          <div
            key={proyecto.id}
            id={proyecto.id}
            className="bg-[#f0f0f0] dark:bg-[#241b2f] rounded-t-2xl rounded-br-2xl p-6 scroll-mt-24"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
              <h3 className="text-3xl font-bold text-black dark:text-gray-200">
                {proyecto.titulo}
              </h3>

              <div className="flex items-center gap-4">
                {proyecto.repo && (
                  <a
                    href={proyecto.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-gray-600 dark:text-gray-400 hover:text-blue-400 transition"
                  >
                    <FiGithub size={20} />
                    <span className="text-sm">Código</span>
                  </a>
                )}
                {proyecto.demo && (
                  <a
                    href={proyecto.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-gray-600 dark:text-gray-400 hover:text-blue-400 transition"
                  >
                    <FiExternalLink size={20} />
                    <span className="text-sm">Demo</span>
                  </a>
                )}
              </div>
            </div>

            <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg mb-4">
              {proyecto.descripcion}
            </p>

            <div className="flex flex-wrap gap-2">
              {proyecto.tech.map((t) => (
                <Pill key={t}>{t}</Pill>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}