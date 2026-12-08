const errorHandler = (error, req, res, next) => {
  if (error.name === 'ValidationError') {
    const validationMessages = Object.values(error.errors).map((item) => item.message);
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: validationMessages,
    });
  }

  if (error.code === 11000) {
    return res.status(409).json({
      success: false,
      message: 'A record with the same unique value already exists',
    });
  }

  if (error.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: 'Invalid value supplied for a database field',
    });
  }

  if (error instanceof SyntaxError && error.status === 400 && error.type === 'entity.parse.failed') {
    return res.status(400).json({
      success: false,
      message: 'Malformed JSON request body',
    });
  }

  console.error(`Unexpected server error: ${error.message}`);
  return res.status(500).json({
    success: false,
    message: 'An unexpected server error occurred',
  });
};

module.exports = errorHandler;
