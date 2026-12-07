// Central error handling so every error is returned as clean JSON.

// Runs when no route matched the request.
const notFound = (req, res, next) => {
  res.status(404);
  next(new Error(`Route not found: ${req.originalUrl}`));
};

// Express recognises error handlers by their 4 parameters.
const errorHandler = (err, req, res, next) => {
  let status = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message;

  // Mongoose validation error (e.g. missing required field) => 400
  if (err.name === 'ValidationError') {
    status = 400;
    message = Object.values(err.errors).map((e) => e.message).join(', ');
  }
  // Duplicate key (e.g. email already registered) => 400
  if (err.code === 11000) {
    status = 400;
    message = 'That email is already registered';
  }
  // Invalid ObjectId in the URL => 400
  if (err.name === 'CastError') {
    status = 400;
    message = 'Invalid ID';
  }

  res.status(status).json({ message });
};

module.exports = { notFound, errorHandler };
