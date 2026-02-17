export const BASE_URL = import.meta.env.VITE_API_URL;

export const API_PATHS = {
  AUTH: {
    REGISTER: "/api/auth/register",
    LOGIN: "/api/auth/login",
    GET_PROFILE: "/api/auth/profile",
    UPDATE_PROFILE: "/api/auth/profile",
    CHANGE_PASSWORD: "/api/auth/change-password",
  },

  IMAGES: {
    UPLOAD: "/api/image/upload",
    GET_IMAGES: "/api/images",
    GET_IMAGE_BY_ID: (id) => `/api/images/${id}`,
    UPDATE_IMAGE: (id) => `/api/images/${id}`,
    DELETE_IMAGE: (id) => `/api/images/${id}`,
  },

  PRODUCTOS: {
    GET_PRODUCTS: "/api/productos",
    GET_PRODUCT_BY_ID: (id) => `/api/productos/${id}`,
    CREATE: "/api/productos",
    UPDATE_PRODUCT: (id) => `/api/productos/${id}`,
    DELETE_PRODUCT: (id) => `/api/productos/${id}`,
  },
};
