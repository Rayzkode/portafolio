import Pill from './pill'

/*
  PLANTILLA — edita solo estos dos arrays con tu información real.
  No necesitas tocar el JSX de abajo.
*/

const trabajos = [
  {
    puesto: "Software Engineer",
    empresa: "Nombre de la empresa",
    periodo: "Ene 2023 — Presente",
    descripcion:
      "Descripción breve de tus responsabilidades principales y el impacto que tuviste en el equipo o producto.",
    tech: ["Laravel", "React", "Docker"],
  },
  {
    puesto: "Software Engineer Intern",
    empresa: "Nombre de la empresa",
    periodo: "Jun 2022 — Dic 2022",
    descripcion:
      "Descripción breve de tus responsabilidades principales y el impacto que tuviste en el equipo o producto.",
    tech: ["Flutter", "Git"],
  },
  // 👉 añade más objetos aquí siguiendo el mismo formato
]

const skills = [
  {
    categoria: "Backend",
    items: ["Laravel", "Python", "Node.js"],
  },
  {
    categoria: "Frontend",
    items: ["React", "JavaScript", "Tailwind CSS"],
  },
  {
    categoria: "DevOps & Herramientas",
    items: ["Docker", "Git", "Servicenow"],
  },
  // 👉 añade más categorías aquí siguiendo el mismo formato
]

export default function Trayectoria() {
  return (
    <section id="trayectoria" className="py-24">
      <h2 className="text-5xl md:text-6xl font-bold text-black dark:text-gray-300 mb-14">
        Mi trayectoria
      </h2>

      {/* Trabajos */}
      <div id="trabajos" className="mb-20 scroll-mt-24">
        <p className="text-2xl text-gray-500 dark:text-gray-500 mb-8">Experiencia</p>

        <div className="flex flex-col gap-6">
          {trabajos.map((trabajo, i) => (
            <div
              key={i}
              className="relative pl-6 before:absolute before:left-0 before:top-2 before:h-[calc(100%-1rem)] before:w-[2px] before:bg-gray-300 dark:before:bg-[#3f394a] before:content-['']"
            >
              <span className="absolute left-[-5px] top-2 w-3 h-3 rounded-full bg-[#f0f0f0] dark:bg-[#241b2f] border-2 border-gray-400 dark:border-gray-500" />

              <div className="bg-[#f0f0f0] dark:bg-[#241b2f] rounded-t-2xl rounded-br-2xl p-5">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2">
                  <h3 className="text-2xl font-bold text-black dark:text-gray-200">
                    {trabajo.puesto} · {trabajo.empresa}
                  </h3>
                  <span className="text-sm text-gray-500 dark:text-gray-500 whitespace-nowrap">
                    {trabajo.periodo}
                  </span>
                </div>

                <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                  {trabajo.descripcion}
                </p>

                <div className="flex flex-wrap gap-2">
                  {trabajo.tech.map((t) => (
                    <Pill key={t}>{t}</Pill>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Skills */}
      <div id="skills" className="scroll-mt-24">
        <p className="text-2xl text-gray-500 dark:text-gray-500 mb-8">Skills</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map((grupo) => (
            <div
              key={grupo.categoria}
              className="bg-[#f0f0f0] dark:bg-[#241b2f] rounded-t-2xl rounded-br-2xl p-5"
            >
              <h3 className="text-lg font-bold text-black dark:text-gray-200 mb-3">
                {grupo.categoria}
              </h3>
              <div className="flex flex-wrap gap-2">
                {grupo.items.map((item) => (
                  <Pill key={item}>{item}</Pill>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}