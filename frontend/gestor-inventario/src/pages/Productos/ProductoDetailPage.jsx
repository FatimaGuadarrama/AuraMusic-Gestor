import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import productService from "../../services/productService";
import Spinner from "../../components/common/Spinner";
import { BASE_URL } from "../../utils/apiPaths";

const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await productService.getProductById(id);
        setProduct(data);
      } catch (error) {
        console.error("Error al obtener el producto:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <Spinner />;

  if (!product) {
    return (
      <section className="px-[9%] py-8 text-center">
        <h1 className="text-[3rem] text-[#333]">Producto no encontrado</h1>
      </section>
    );
  }

  return (
    <section className="px-[9%] py-8 min-h-screen bg-light">

      {/* BOTÓN VOLVER */}
      <div className="mb-8">
        <Link
          to="/home#products"
          className="inline-block rounded-[5rem] bg-[#333] text-[#83b9c5] px-10 py-3 text-[1.6rem] hover:bg-accent hover:text-dark cursor-pointer transition"
        >
          ← Volver a Inicio
        </Link>
      </div>

      {/* TITULO */}
      <h1 className="text-center text-[4rem] text-[#333] p-4 my-8 bg-[rgba(54,51,255,0.05)]">
        Detalles del <span className="text-accent">producto</span>
      </h1>

      {/* CARD PRINCIPAL */}
      <div className="flex justify-center">
        <div className="flex flex-wrap bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow max-w-[90rem] w-full">

          {/* IMAGEN */}
          <div className="flex-1 min-w-[35rem] flex items-center justify-center p-8 bg-[rgba(54,51,255,0.02)]">
            <img
              src={
                product.foto_producto
                  ? `http://localhost:8000/uploads/images/${product.foto_producto}`
                  : "/no-image.png"
              }
              alt={product.nombre}
              className="max-h-[40rem] object-contain transition-transform duration-300 hover:scale-105"
            />
          </div>

          {/* CONTENIDO */}
          <div className="flex-1 min-w-[35rem] p-8 flex flex-col justify-center">

            {/* NOMBRE */}
            <h2 className="text-[3rem] text-[#333] mb-4">
              {product.nombre}
            </h2>

            {/* PRECIOS */}
            <div className="mb-6 space-y-2">

              <div className="flex justify-between text-[1.8rem]">
                <span className="text-[#333] font-medium">Precio de venta:</span>
                <span className="text-accent font-semibold">
                  $ {product.precio_venta}
                </span>
              </div>

              <div className="flex justify-between text-[1.6rem]">
                <span className="text-[#333] font-medium">Precio de compra:</span>
                <span className="text-[#8d9dad]">
                  $ {product.precio_compra}
                </span>
              </div>

            </div>

            {/* STOCK */}
            <div className="text-[1.6rem] text-[#333] mb-2">
              <strong className="text-accent">Stock disponible:</strong>{" "}
              {product.stock}
            </div>

            {/* PROVEEDORES */}
            <div className="text-[1.6rem] text-[#333] mb-2">
              <strong className="text-accent">Proveedores:</strong>{" "}
              {product.proveedores?.length > 0
                ? product.proveedores.join(", ")
                : "No registrados"}
            </div>

            {/* SUCURSALES */}
            <div className="text-[1.6rem] text-[#333] mb-2">
              <strong className="text-accent">Sucursales disponibles:</strong>{" "}
              {product.sucursales_disponible?.length > 0
                ? product.sucursales_disponible.join(", ")
                : "No disponibles"}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetailPage;