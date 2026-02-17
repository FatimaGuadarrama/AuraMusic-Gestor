// ================================
// IMPORTS
// ================================
import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { Menu, User } from "lucide-react";

const Navbar = () => {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 bg-dark px-[14%] py-10 flex items-center justify-between z-[1000] shadow-[0_12px_24px_rgba(0,0,0,0.6)]">
      {/* Logo */}
      <a href="/home" className="text-6xl font-extrabold text-light">
        AuraMusic<span className="text-accent">.</span>
      </a>

      {/* Botón menú móvil */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden text-light hover:text-accent"
        aria-label="Toggle menu"
      >
        <Menu size={40} />
      </button>

      {/* Navegación */}
      <nav
        className={`${
          isOpen ? "flex" : "hidden"
        } md:flex flex-col md:flex-row md:space-x-14 absolute md:static top-full left-0 w-full md:w-auto bg-dark md:bg-transparent px-12 md:px-0 py-10 md:py-0`}
      >
        <a href="#home" className="text-3xl text-light hover:text-accent">
          Inicio
        </a>
        <a href="#about" className="text-3xl text-light hover:text-accent">
          Sistema
        </a>
        <a href="#products" className="text-3xl text-light hover:text-accent">
          Inventario
        </a>
        <a href="#contact" className="text-3xl text-light hover:text-accent">
          Contacto
        </a>
      </nav>

      {/* Perfil y logout */}
      <div className="flex items-center space-x-12">
        {/* Perfil con dropdown */}
        <div className="relative">
          <button
            onClick={() => setAccountOpen(!accountOpen)}
            className="flex items-center gap-5 pl-5 border-l border-slate-200/40"
          >
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-slate-600 to-slate-800 flex items-center justify-center text-white shadow-md">
              <User size={28} strokeWidth={2.5} />
            </div>
            <div className="hidden md:block text-left">
              <p className="text-2xl font-semibold text-light">
                {user?.username || "Usuario"}
              </p>
              <p className="text-lg text-[#83b9c5]">
                {user?.email || "user@example.com"}
              </p>
            </div>
          </button>

          {/* Dropdown de cuenta */}
          {accountOpen && (
            <div className="absolute right-0 mt-4 w-64 bg-dark border border-slate-700 rounded-xl shadow-lg p-4 space-y-4">
              <a
                href="/profile"
                className="block text-xl text-light hover:text-accent"
              >
                Ver detalles de la cuenta
              </a>
            </div>
          )}
        </div>

        {/* Logout */}
        <button
          onClick={logout}
          className="text-3xl text-light hover:text-red-500 flex items-center gap-3"
        >
          <i className="fas fa-sign-out-alt"></i> Cerrar sesión
        </button>
      </div>
    </header>
  );
};

export default Navbar;