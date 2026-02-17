import { jest } from "@jest/globals";

// Mock manual del modelo Producto
jest.unstable_mockModule("../../models/Producto.js", () => ({
  default: {
    find: jest.fn(),
    create: jest.fn(),
  },
}));

// Importamos el controlador después de definir el mock
const { getProducto } = await import("../../controllers/productoController.js");
const { default: Producto } = await import("../../models/Producto.js");

describe("Producto Controller - getProducto", () => {
  test("Debe devolver lista de productos", async () => {
    const mockProductos = [{ nombre: "Laptop", stock: 10 }];
    Producto.find.mockResolvedValue(mockProductos);

    const req = {};
    const res = {
      json: jest.fn()
    };

    await getProducto(req, res);

    expect(res.json).toHaveBeenCalledWith(mockProductos);
  });
});