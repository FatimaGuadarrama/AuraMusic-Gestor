import { jest } from "@jest/globals";

// Mock manual del modelo User
jest.unstable_mockModule("../../models/User.js", () => ({
  default: {
    findOne: jest.fn(),
    create: jest.fn(),
  },
}));

// Importamos el controlador después de definir el mock
const { register } = await import("../../controllers/authController.js");
const { default: User } = await import("../../models/User.js");

describe("Auth Controller - Register", () => {
  test("Debe devolver error si el usuario ya existe", async () => {
    const req = {
      body: { username: "leo", email: "test@test.com", password: "123456" }
    };

    // Mockeamos la respuesta de findOne
    User.findOne.mockResolvedValue({ email: "test@test.com" });

    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };

    await register(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({ success: false })
    );
  });
});