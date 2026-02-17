import React from "react";
import ProductoListPage from "../Productos/ProductoListPage";
import AppLayout from "../../components/layout/AppLayout";

const HomePage = () => {
  return (
    <AppLayout>
      {/* HOME */}
      <section
        id="home"
        className="flex items-center min-h-screen bg-[url('/Instrumentos1.jpg')] bg-cover bg-center pb-8"
      >
        <div className="max-w-[50rem]">
          <h3 className="text-[6rem] text-black">AuraMusic Inventarios</h3>
          <span className="text-[3.5rem] text-accent py-4 leading-[1.5]">
            Administra instrumentos y equipos con facilidad
          </span>
          <p className="text-[1.5rem] text-[#8d9dad] py-4 leading-[1.5]">
            Este sistema está diseñado para el control interno de AuraMusic,
            permitiendo gestionar el inventario de instrumentos y equipos de
            manera organizada, eficiente y centralizada.
          </p>
          <a
            href="#products"
            className="inline-block mt-4 rounded-[5rem] bg-[#333] text-[#83b9c5] px-14 py-4 text-[1.7rem] hover:bg-accent hover:text-dark cursor-pointer"
          >
            Ver inventario
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="px-[9%] py-8">
        <h1 className="text-center text-[4rem] text-[#333] p-4 my-8 bg-[rgba(54,51,255,0.05)]">
          <span className="text-accent"> Acerca del </span> sistema
        </h1>
        <div className="flex flex-wrap items-center gap-8 py-8 pb-12">
          <div className="flex-1 min-w-[40rem] relative">
            <video
              src="/Instrumentos2.mp4"
              loop
              autoPlay
              muted
              className="w-full h-full object-cover border-[1.5rem] border-[#97b7da] rounded shadow"
            ></video>
            <h3 className="absolute top-1/2 -translate-y-1/2 text-[3rem] bg-[#97b7da] w-full p-4 text-center mix-blend-screen">
              Control claro y organizado
            </h3>
          </div>

          <div className="flex-1 min-w-[40rem]">
            <h3 className="text-[3rem] text-[#333]">¿Qué hace?</h3>
            <p className="text-[1.5rem] text-[#8d9dad] py-2 leading-[1.5]">
              Permite registrar, actualizar y eliminar productos del inventario
              de AuraMusic, manteniendo siempre la información actualizada.
            </p>
            <p className="text-[1.5rem] text-[#8d9dad] py-2 leading-[1.5]">
              Facilita el control de existencias y reduce errores en la gestión
              de instrumentos y equipos.
            </p>
            <p className="text-[1.5rem] text-[#8d9dad] py-2 leading-[1.5]">
              Con este sistema, AuraMusic asegura una administración eficiente
              y decisiones rápidas basadas en datos confiables.
            </p>
            <a
              href="#contact"
              className="inline-block mt-4 rounded-[5rem] bg-[#333] text-[#83b9c5] px-14 py-4 text-[1.7rem] hover:bg-accent hover:text-dark cursor-pointer"
            >
              Más información
            </a>
          </div>
        </div>
      </section>

      {/* PRODUCTOS */}
      <section id="products" className="w-full py-8">
        <h1 className="text-center text-[4rem] text-[#333] p-4 my-8 bg-[rgba(54,51,255,0.05)]">
          Inventario de <span className="text-accent">productos</span>
        </h1>
        <ProductoListPage />
      </section>

      {/* FOOTER */}
      <section id="contact" className="px-[9%] py-8 bg-light">
        <div className="flex flex-wrap gap-6">
          <div className="flex-1 min-w-[25rem] text-center">
            <h3 className="text-[#333] text-[2.5rem] p-4">Accesos rápidos</h3>
            <a href="#home" className="block text-[#666] text-[1.5rem] p-4 hover:text-accent hover:underline">
              Inicio
            </a>
            <a href="#about" className="block text-[#666] text-[1.5rem] p-4 hover:text-accent hover:underline">
              Acerca del sistema
            </a>
            <a href="#products" className="block text-[#666] text-[1.5rem] p-4 hover:text-accent hover:underline">
              Inventario
            </a>
            <a href="#contact" className="block text-[#666] text-[1.5rem] p-4 hover:text-accent hover:underline">
              Contacto
            </a>
          </div>

          <div className="flex-1 min-w-[25rem] text-center">
            <h3 className="text-[#333] text-[2.5rem] p-4">Soporte interno</h3>
            <a href="#" className="block text-[#666] text-[1.5rem] p-4 hover:text-accent hover:underline">
              55 3458 5342
            </a>
            <a href="#" className="block text-[#666] text-[1.5rem] p-4 hover:text-accent hover:underline">
              soporte@auramusic.mx
            </a>
            <a href="#" className="block text-[#666] text-[1.5rem] p-4 hover:text-accent hover:underline">
              Ciudad de México, México - 06000
            </a>
          </div>
        </div>

        <div className="text-center mt-6 pt-6 text-[2rem] text-[#333] border-t border-[rgba(0,0,0,0.1)]">
          © <span className="text-accent">AuraMusic Inventarios</span> 2026
        </div>
      </section>
    </AppLayout>
  );
};

export default HomePage;