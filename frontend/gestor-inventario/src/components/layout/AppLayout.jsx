// ================================
// IMPORTS
// ================================
import React from "react";
import Navbar from "./Navbar"; // tu nuevo componente de navegación

// ================================
// COMPONENTE APP LAYOUT
// ================================
const AppLayout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-neutral-50 text-neutral-900">
      {/* Navbar */}
      <Navbar />

      {/* Contenido principal */}
      <main className="flex-1 overflow-x-hidden overflow-y-auto p-6 mt-[100px]">
        {children}
      </main>
    </div>
  );
};

export default AppLayout;