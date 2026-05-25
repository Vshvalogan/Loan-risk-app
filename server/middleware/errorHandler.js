const errorHandler = (err, req, res, next) => {
    console.error(err);
  
    // Multer errors
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ success: false, message: 'File too large. Max 10MB.', code: 'FILE_TOO_LARGE' });
    }
    if (err.message === 'Only PDF files are allowed') {
      return res.status(400).json({ success: false, message: err.message, code: 'INVALID_FILE_TYPE' });
    }
  
    const status = err.statusCode || err.status || 500;
    res.status(status).json({
      success: false,
      message: err.message || 'Internal server error',
      code: err.code || 'INTERNAL_ERROR',
    });
  };
  
  module.exports = errorHandler;