import React from 'react'
import Pill from './pill'

export default function Hero() {
  return (
    <section>

      <section id='sobreMi' className="h-screen flex items-start pt-8">
        <div className="flex flex-col items-start gap-6 max-w-5xl">

          {/* Nombre */}
          <h1 className="text-7xl md:text-9xl font-bold text-black dark:text-gray-300 transition duration-500">
            HÉCTOR LARA
          </h1>

          {/* Subtítulo */}
          <p className="text-4xl text-gray-600 dark:text-gray-400">
            Hey there!, I'm Hector, a passionate software engineer with a love for web development.
          </p>

          {/* Descripción */}
          <div className="bg-[#f0f0f0] dark:bg-[#241b2f] rounded-t-2xl rounded-br-2xl p-5 text-2xl">
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Computer Engineer specializing in Software Engineering with experience in web and mobile application development. Proficient in key technologies such as Laravel, Flutter, React, Docker, and Git, among others. Passionate about creating functional solutions with a strong focus on user experience and the implementation of best development practices, seeking a challenging role where I can apply my full-stack development skills to contribute to the success of innovative projects.
            </p>
          </div>

          {/* Pills */}
          <div className="flex flex-wrap gap-2 sm:gap-3">
            <Pill icon="laravel">Laravel</Pill>
            <Pill icon="flutter">Flutter</Pill>
            <Pill icon="react">React</Pill>
            <Pill icon="docker">Docker</Pill>
            <Pill icon="git">Git</Pill>
            <Pill icon="javascript">JavaScript</Pill>
            <Pill icon="python">Python</Pill>
            <Pill icon="servicenow">Servicenow</Pill>
          </div>

        </div>
      </section>

      <section id='sobreMi' className="h-screen flex items-start pt-8">
        <div className="flex flex-col items-start gap-6 max-w-5xl">

          {/* Nombre */}
          <h1 className="text-7xl md:text-9xl font-bold text-black dark:text-gray-300 transition duration-500">
            HÉCTOR LARA
          </h1>

          {/* Subtítulo */}
          <p className="text-4xl text-gray-600 dark:text-gray-400">
            Hey there!, I'm Hector, a passionate software engineer with a love for web development.
          </p>

          {/* Descripción */}
          <div className="bg-[#f0f0f0] dark:bg-[#241b2f] rounded-t-2xl rounded-br-2xl p-5 text-2xl">
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Computer Engineer specializing in Software Engineering with experience in web and mobile application development. Proficient in key technologies such as Laravel, Flutter, React, Docker, and Git, among others. Passionate about creating functional solutions with a strong focus on user experience and the implementation of best development practices, seeking a challenging role where I can apply my full-stack development skills to contribute to the success of innovative projects.
            </p>
          </div>

          {/* Pills */}
          <div className="flex flex-wrap gap-2 sm:gap-3">
            <Pill icon="laravel">Laravel</Pill>
            <Pill icon="flutter">Flutter</Pill>
            <Pill icon="react">React</Pill>
            <Pill icon="docker">Docker</Pill>
            <Pill icon="git">Git</Pill>
            <Pill icon="javascript">JavaScript</Pill>
            <Pill icon="python">Python</Pill>
            <Pill icon="servicenow">Servicenow</Pill>
          </div>

        </div>
      </section>

    </section>
  )
}