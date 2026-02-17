import request from "supertest";
import app from "../../app.js";
import User from "../../models/User.js";

describe("Auth Routes", () => {
  test("POST /api/auth/register debe registrar usuario", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({
        username: "leo",
        email: "leo@test.com",
        password: "123456"
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
  });

  test("POST /api/auth/login debe fallar si no existe usuario", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({
        email: "noexiste@test.com",
        password: "123456"
      });

    expect(res.statusCode).toBe(401);
  });
});