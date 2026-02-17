import axiosInstance from '../utils/axiosInstance';
import { API_PATHS } from '../utils/apiPaths';

// Obtener todos los productos
const getProducts = async () => {
  try {
    const response = await axiosInstance.get(API_PATHS.PRODUCTOS.GET_PRODUCTS);

    console.log("Respuesta productos:", response.data);

    // Blindaje por si backend no devuelve arreglo
    if (Array.isArray(response.data)) {
      return response.data;
    }

    if (Array.isArray(response.data?.data)) {
      return response.data.data;
    }

    if (Array.isArray(response.data?.productos)) {
      return response.data.productos;
    }

    return [];

  } catch (error) {
    console.error("Error getProducts:", error);
    return []; // nunca rompas render
  }
};

// Obtener producto por ID
const getProductById = async (id) => {
  try {
    const response = await axiosInstance.get(API_PATHS.PRODUCTOS.GET_PRODUCT_BY_ID(id));
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Error al obtener detalles del producto' };
  }
};

// Crear producto
const createProduct = async (formData) => {
  try {
    const response = await axiosInstance.post(
      API_PATHS.PRODUCTOS.CREATE,
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Error al crear producto' };
  }
};

// Actualizar producto
const updateProduct = async (id, formData) => {
  try {
    const response = await axiosInstance.put(
      API_PATHS.PRODUCTOS.UPDATE_PRODUCT(id),
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Error al actualizar producto' };
  }
};

// Eliminar producto
const deleteProduct = async (id) => {
  try {
    const response = await axiosInstance.delete(API_PATHS.PRODUCTOS.DELETE_PRODUCT(id));
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Error al eliminar producto' };
  }
};

const productService = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};

export default productService;