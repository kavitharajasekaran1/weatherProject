const { NotFoundError, ServiceUnavailableError } = require("../utils/customErrors");

describe("Custom Error Classes", () => {
  describe("NotFoundError", () => {
    test("should set correct name, message, and statusCode", () => {
      const err = new NotFoundError("Resource not found");

      expect(err).toBeInstanceOf(Error);
      expect(err).toBeInstanceOf(NotFoundError);
      expect(err.name).toBe("NotFoundError");
      expect(err.message).toBe("Resource not found");
      expect(err.statusCode).toBe(404);
    });
  });

  describe("ServiceUnavailableError", () => {
    test("should set correct name, message, and statusCode", () => {
      const err = new ServiceUnavailableError("Service is down");

      expect(err).toBeInstanceOf(Error);
      expect(err).toBeInstanceOf(ServiceUnavailableError);
      expect(err.name).toBe("ServiceUnavailableError");
      expect(err.message).toBe("Service is down");
      expect(err.statusCode).toBe(503);
    });
  });
});
