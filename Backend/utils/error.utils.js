// A simple custom error class
class AppError extends Error {
    constructor(message, statusCode) {
      super(message); // set the error message
      this.statusCode = statusCode; // example: 400, 404, 500
    }
  }
  
  module.exports = AppError;
  