import React, { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { Trash2, Pencil } from "lucide-react";
import { Link } from "react-router-dom";

import productService from "../../services/productService";
import Spinner from "../../components/common/Spinner";

const ProductListPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [uploadFile, setUploadFile] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [editUploadFile, setEditUploadFile] = useState(null);

  const fetchProducts = async () => {
    try {
      const data = await productService.getProducts();
      setProducts(Array.isArray(data) ? data : []);
    } catch (error) {
      toast.error("Error al obtener los productos");
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    try {
      await productService.deleteProduct(id);
      toast.success("Producto eliminado correctamente");
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (error) {
      toast.error("No se pudo eliminar el producto");
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    try {
      await productService.createProduct(formData);
      toast.success("Producto creado correctamente");
      setShowModal(false);
      setUploadFile(null);
      fetchProducts();
    } catch (error) {
      toast.error("Error al crear producto");
    }
  };

  // Abrir modal de edición
  const handleEditClick = (product) => {
    setEditProduct(product);
    setShowEditModal(true);
  };

  // Guardar cambios
  const handleUpdate = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    try {
      await productService.updateProduct(editProduct._id, formData);
      toast.success("Producto actualizado correctamente");
      setShowEditModal(false);
      setEditProduct(null);
      fetchProducts();
    } catch (error) {
      toast.error("Error al actualizar producto");
    }
  };

  if (loading) return <Spinner />;

  return (
    <section className="w-full py-8">
      {/* Botón agregar producto */}
      <div className="text-center mb-8">
        <button
          onClick={() => setShowModal(true)}
          className="inline-block mt-4 rounded-[5rem] bg-[#333] text-[#83b9c5] px-14 py-4 text-[1.7rem] hover:bg-accent hover:text-dark cursor-pointer"
        >
          + Agregar Producto
        </button>
      </div>

      {/* Lista de productos */}
      <div className="flex flex-wrap gap-8 justify-center">
        {products.length === 0 ? (
          <h2 className="text-center text-[2rem] text-[#666]">
            No hay productos registrados
          </h2>
        ) : (

          products.map((product) => (
            <div
              key={product._id}
              className="w-[33rem] bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              {/* Imagen con hover */}
              <div className="relative text-center pt-4 overflow-hidden group">
                <img
                  src={
                    product.foto_producto
                      ? `http://localhost:8000/uploads/images/${product.foto_producto}`
                      : "/no-image.png"
                  }
                  alt={product.nombre}
                  className="h-[25rem] mx-auto transition-transform duration-300 group-hover:scale-110"
                />

                {/* Botones flotantes */}
                <div className="absolute bottom-2 left-2 flex gap-2">
                  <Link
                    to={`/productos/${product._id}`}
                    className="rounded-[5rem] bg-[#333] text-[#83b9c5] px-6 py-2 text-[1.4rem] hover:bg-accent hover:text-dark cursor-pointer"
                  >
                    Ver Detalles
                  </Link>
                  <button
                    onClick={() => handleEditClick(product)}
                    className="rounded-[5rem] bg-blue-600 text-white px-6 py-2 text-[1.4rem] hover:bg-blue-700 cursor-pointer flex items-center gap-1"
                  >
                    <Pencil size={18} /> Editar
                  </button>
                  <button
                    onClick={() => handleDelete(product._id)}
                    className="rounded-[5rem] bg-red-600 text-white px-6 py-2 text-[1.4rem] hover:bg-red-700 cursor-pointer flex items-center gap-1"
                  >
                    <Trash2 size={18} /> Eliminar
                  </button>
                </div>
              </div>

              {/* Contenido */}
              <div className="p-4 text-center">
                <h3 className="text-[2rem] text-[#333]">{product.nombre}</h3>
                <div className="text-[1.7rem] text-accent font-semibold">
                  $ {product.precio_venta}
                  <span className="block text-[1.4rem] text-[#8d9dad] line-through">
                    $ {product.precio_compra}
                  </span>
                </div>
                <p className="text-[1.4rem] text-[#8d9dad] mt-2">
                  Stock: {product.stock}
                </p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal agregar producto */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center backdrop-blur-[2px] bg-black/30 z-50">
          <div className="bg-white rounded-[1rem] shadow-lg w-[45rem] p-6 border border-gray-200">
            <h2 className="text-[2.2rem] font-semibold text-[#333] mb-6 text-center">
              Agregar Producto
            </h2>

            <form onSubmit={handleCreate} className="space-y-5">
              <input
                name="nombre"
                type="text"
                placeholder="Nombre"
                className="w-full border border-gray-300 rounded px-4 py-2 text-[1.4rem] focus:outline-none focus:ring-2 focus:ring-accent"
                required
              />
              <input
                name="precio_compra"
                type="number"
                placeholder="Precio de compra"
                className="w-full border border-gray-300 rounded px-4 py-2 text-[1.4rem] focus:outline-none focus:ring-2 focus:ring-accent"
                required
              />
              <input
                name="precio_venta"
                type="number"
                placeholder="Precio de venta"
                className="w-full border border-gray-300 rounded px-4 py-2 text-[1.4rem] focus:outline-none focus:ring-2 focus:ring-accent"
                required
              />
              <input
                name="stock"
                type="number"
                placeholder="Stock"
                className="w-full border border-gray-300 rounded px-4 py-2 text-[1.4rem] focus:outline-none focus:ring-2 focus:ring-accent"
                required
              />
              <input
                name="proveedores"
                type="text"
                placeholder="Proveedores (coma separados)"
                className="w-full border border-gray-300 rounded px-4 py-2 text-[1.4rem] focus:outline-none focus:ring-2 focus:ring-accent"
                required
              />
              <input
                name="sucursales_disponible"
                type="text"
                placeholder="Sucursales disponibles (coma separados)"
                className="w-full border border-gray-300 rounded px-4 py-2 text-[1.4rem] focus:outline-none focus:ring-2 focus:ring-accent"
                required
              />

              {/* Upload de imagen */}
              <div className="space-y-2">
                <label className="block text-[1.4rem] font-medium text-gray-700">
                  Imagen del producto
                </label>
                <div className="relative border-2 border-dashed border-gray-300 rounded-lg bg-gray-50 hover:border-accent hover:bg-gray-100 transition-all duration-200">
                  <input
                    id="file-upload"
                    type="file"
                    name="foto_producto"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    accept="image/*"
                    onChange={(e) => setUploadFile(e.target.files[0])}
                  />
                  <div className="flex flex-col items-center justify-center py-6 px-4">
                    <div className="w-12 h-12 rounded-lg bg-gray-200 flex items-center justify-center mb-3">
                      <svg
                        className="w-6 h-6 text-accent"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        viewBox="0 0 24 24"
                      >
                        <path d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M16 12l-4-4-4 4m4-4v12" />
                      </svg>
                    </div>
                    {uploadFile ? (
                      <p className="text-[1.4rem] text-gray-700">
                        Archivo seleccionado:{" "}
                        <span className="text-accent font-medium">{uploadFile.name}</span>
                      </p>
                    ) : (
                      <>
                        <p className="text-[1.4rem] text-gray-600">
                          <span className="text-accent">Haz clic para subir</span> o arrastra y suelta
                        </p>
                        <p className="text-[1.2rem] text-gray-500">Imágenes JPG/PNG hasta 5 MB</p>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Botones */}
              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setUploadFile(null);
                  }}
                  className="rounded-[5rem] bg-gray-300 text-[#333] px-6 py-2 text-[1.4rem] hover:bg-gray-400 transition"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="rounded-[5rem] bg-accent text-white px-6 py-2 text-[1.4rem] hover:bg-[#333] transition"
                >
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal editar producto */}
      {showEditModal && editProduct && (
        <div className="fixed inset-0 flex items-center justify-center backdrop-blur-[2px] bg-black/30 z-50">
          <div className="bg-white rounded-[1rem] shadow-lg w-[45rem] p-6 border border-gray-200">
            <h2 className="text-[2.2rem] font-semibold text-[#333] mb-6 text-center">
              Editar Producto
            </h2>

            <form onSubmit={handleUpdate} className="space-y-5">
              <input
                name="nombre"
                type="text"
                defaultValue={editProduct.nombre}
                className="w-full border border-gray-300 rounded px-4 py-2 text-[1.4rem] focus:outline-none focus:ring-2 focus:ring-accent"
                required
              />
              <input
                name="precio_compra"
                type="number"
                defaultValue={editProduct.precio_compra}
                className="w-full border border-gray-300 rounded px-4 py-2 text-[1.4rem] focus:outline-none focus:ring-2 focus:ring-accent"
                required
              />
              <input
                name="precio_venta"
                type="number"
                defaultValue={editProduct.precio_venta}
                className="w-full border border-gray-300 rounded px-4 py-2 text-[1.4rem] focus:outline-none focus:ring-2 focus:ring-accent"
                required
              />
              <input
                name="stock"
                type="number"
                defaultValue={editProduct.stock}
                className="w-full border border-gray-300 rounded px-4 py-2 text-[1.4rem] focus:outline-none focus:ring-2 focus:ring-accent"
                required
              />

              {/* Botones */}
              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowEditModal(false);
                    setEditProduct(null);
                  }}
                  className="rounded-[5rem] bg-gray-300 text-[#333] px-6 py-2 text-[1.4rem] hover:bg-gray-400 transition"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="rounded-[5rem] bg-accent text-white px-6 py-2 text-[1.4rem] hover:bg-[#333] transition"
                >
                  Guardar cambios
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default ProductListPage;