import request from "supertest";
import app from "../../app.js";

describe("Producto Routes", () => {
  let token;

  beforeAll(async () => {
    // Registrar usuario
    await request(app)
      .post("/api/auth/register")
      .send({
        username: "leo",
        email: "leo@test.com",
        password: "123456"
      });

    // Hacer login para obtener token válido
    const res = await request(app)
      .post("/api/auth/login")
      .send({
        email: "leo@test.com",
        password: "123456"
      });

    token = res.body.token; // login devuelve token directamente
    console.log("Token obtenido en test:", token);
  });

  test("GET /api/productos debe devolver productos", async () => {
    const res = await request(app)
      .get("/api/productos")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test("POST /api/productos debe crear producto", async () => {
    const res = await request(app)
      .post("/api/productos")
      .set("Authorization", `Bearer ${token}`)
      .send({
        nombre: "Guitarra",
        stock: 10,
        precio_compra: 12000,
        precio_venta: 15000
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.nombre).toBe("Guitarra");
  });
});