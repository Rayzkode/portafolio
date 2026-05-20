function Navbar() {
  return (
    <div className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50">
      
      <nav className=" bg-[#A49F9D] backdrop-blur-md text-[#7F1D1A] px-15 py-3 rounded-full shadow-lg border border-gray-700">
        
        <div className="flex space-x-20">
          <a href="#inicio" className="hover:text-blue-400 transition duration-300">
            Inicio
          </a>
          <a href="#proyectos" className="hover:text-blue-400 transition duration-300">
            Proyectos
          </a>
          <a href="#contacto" className="hover:text-blue-400 transition duration-300">
            Contacto
          </a>
        </div>

      </nav>

    </div>
  );
}

export default Navbar;