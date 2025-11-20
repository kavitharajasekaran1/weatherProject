const { sendSuccessResponse, sendErrorResponse } = require('../utils/responseHandler');

describe('Response Handler', () => {
  let mockResponse;

  // Before each test, reset the mock response object
  beforeEach(() => {
    mockResponse = {
      status: jest.fn().mockReturnThis(), // mockReturnThis allows chaining .status().json()
      json: jest.fn(),
    };
  });

  describe('sendSuccessResponse', () => {
    it('should send a success response with default status 200', () => {
      const data = { message: 'Operation successful' };
      sendSuccessResponse(mockResponse, data);

      // Expect status to be called with 200
      expect(mockResponse.status).toHaveBeenCalledWith(200);
      // Expect json to be called with the correct success payload
      expect(mockResponse.json).toHaveBeenCalledWith({
        status: 'success',
        data,
      });
    });

    it('should send a success response with a custom status code', () => {
      const data = { id: 123, name: 'New Item' };
      const statusCode = 201; // Created
      sendSuccessResponse(mockResponse, data, statusCode);

      // Expect status to be called with the custom code
      expect(mockResponse.status).toHaveBeenCalledWith(statusCode);
      expect(mockResponse.json).toHaveBeenCalledWith({
        status: 'success',
        data,
      });
    });
  });

  describe('sendErrorResponse', () => {
    it('should send an error response with default status 500', () => {
      const message = 'An internal error occurred';
      sendErrorResponse(mockResponse, message);

      expect(mockResponse.status).toHaveBeenCalledWith(500);
      expect(mockResponse.json).toHaveBeenCalledWith({
        status: 'error',
        message,
      });
    });

    it('should send an error response with a custom status code', () => {
      const message = 'Not Found';
      const statusCode = 404;
      sendErrorResponse(mockResponse, message, statusCode);

      expect(mockResponse.status).toHaveBeenCalledWith(statusCode);
      expect(mockResponse.json).toHaveBeenCalledWith({
        status: 'error',
        message,
      });
    });
  });
});
