import { useState } from "react";
import {
  ChevronRight,
  Files,
  Search,
  GitGraph,
  BugPlay,
  Blocks,
  Container,
} from "lucide-react";

import { FaReact } from "react-icons/fa";
import { TbFolderCode } from "react-icons/tb";
import { LuFolderGit2 } from "react-icons/lu";
import NightMode from "../nightMode";

function Sidebar() {
  const [openMenus, setOpenMenus] = useState({});

  const toggleMenu = (menu) => {
    setOpenMenus((prev) => ({
      ...prev,
      [menu]: !prev[menu],
    }));
  };

  return (
    // CAMBIO: se agregó "fixed" (antes top-0/left-0 no hacían nada sin position:fixed,
    // por eso el sidebar se iba con el scroll) + "left-12" para no chocar con la barra
    // de iconos + "overflow-y-auto" por si el menú crece más que la pantalla + z-10.
    <aside className="fixed top-0 left-12 h-screen w-64 bg-[#f0f0f0] dark:bg-[#241b2f] text-black dark:text-white p-6 pl-6 overflow-y-auto z-10">
      <aside className="fixed top-0 left-0 h-screen w-12 bg-white dark:bg-[#171520] flex flex-col items-center pt-6 gap-6">
        <Files size={25} color="grey" />
        <NightMode/>
        <Search size={25} color="grey" />
        <GitGraph size={25} color="grey" />
        <BugPlay size={25} color="grey" />
        <Blocks size={25} color="grey" />
        <Container size={25} color="grey" />

      </aside>

      <h2 className="text-xs font-bold mb-6 pl-2">EXPLORER</h2>

      <nav className="flex flex-col space-y-1">
        <div
          className={`relative ${openMenus["portfolio"]
              ? "before:absolute before:left-1.5 before:top-6 before:h-[85%] before:w-[2px] before:bg-[#3f394a] before:content-['']"
              : ""
            }`}
        >
          <button
            onClick={() => toggleMenu("portfolio")}
            className="w-full flex items-center gap-2 hover:text-blue-400 transition py-1"
          >
            <ChevronRight
              size={16}
              className={`transition-transform ${openMenus["portfolio"] ? "rotate-90" : ""
                }`}
            />
            <span>Portfolio</span>
          </button>


          <div
            className={`ml-4 flex flex-col space-y-2 transition-all duration-300 overflow-hidden ${openMenus["portfolio"]
              ? "max-h-[500px] opacity-100"
              : "max-h-0 opacity-0"
              }`}
          >

            {/* CAMBIO: #inicio -> #sobreMi para que coincida con el id real del Hero */}
            <a
              href="#sobreMi"
              className="flex items-center gap-2 hover:text-blue-400"
            >
              <FaReact size={18} color="cyan" />
              SobreMi.jsx
            </a>


            <div className={`relative ${openMenus["trayectoria"]
              ? "before:absolute before:left-1.5 before:top-6 before:h-[80%] before:w-[2px] before:bg-[#3f394a] before:content-['']"
              : ""
            }`}>
              <button
                onClick={() => toggleMenu("trayectoria")}
                className="w-full flex items-center gap-2 hover:text-blue-400 py-1"
              >
                <ChevronRight
                  size={16}
                  className={`transition-transform ${openMenus["trayectoria"] ? "rotate-90" : ""
                    }`}
                />
                <LuFolderGit2 size={18} color="red" />
                Mi trayectoria
              </button>

              <div
                className={`ml-6 flex flex-col space-y-1 text-sm text-gray-400 transition-all duration-300 overflow-hidden ${openMenus["trayectoria"]
                  ? "max-h-40 opacity-100"
                  : "max-h-0 opacity-0"
                  }`}
              >
                {/* Estos ya coinciden con los id="trabajos" e id="skills" de Trayectoria.jsx */}
                <a href="#trabajos" className="hover:text-blue-400">
                  Trabajos
                </a>
                <a href="#skills" className="hover:text-blue-400">
                  Skills
                </a>
              </div>
            </div>


            <div className={`relative ${openMenus["proyectos"]
              ? "before:absolute before:left-1.5 before:top-6 before:h-[80%] before:w-[2px] before:bg-[#3f394a] before:content-['']"
              : ""
            }`}>
              <button
                onClick={() => toggleMenu("proyectos")}
                className="w-full flex items-center gap-2 hover:text-blue-400 py-1"
              >
                <ChevronRight
                  size={16}
                  className={`transition-transform ${openMenus["proyectos"] ? "rotate-90" : ""
                    }`}
                />
                <TbFolderCode size={18} color="green" />
                Proyectos
              </button>

              <div
                className={`ml-6 flex flex-col space-y-1 text-sm text-gray-400 transition-all duration-300 overflow-hidden ${openMenus["proyectos"]
                  ? "max-h-40 opacity-100"
                  : "max-h-0 opacity-0"
                  }`}
              >
                {/* Ya coinciden con los id="p1", id="p2", id="p3" de Proyectos.jsx */}
                <a href="#p1" className="hover:text-blue-400">
                  Proyecto 1
                </a>
                <a href="#p2" className="hover:text-blue-400">
                  Proyecto 2
                </a>
                <a href="#p3" className="hover:text-blue-400">
                  Proyecto 3
                </a>
              </div>
            </div>

          </div>
        </div>

      </nav>
    </aside>
  );
}

export default Sidebar;