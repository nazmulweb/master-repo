const config = require('../config');
const logger = require('../utils/logger');
const ApiError = require('../utils/apiError');
const apiResponse = require('../utils/apiResponse');

const errorHandler = (err, req, res, next) => {
  let { statusCode, message } = err;

  if (config.env === 'development') {
    logger.error(err);
  }

  if (!(err instanceof ApiError)) {
    statusCode = err.statusCode || 500;
    message = err.message || 'Internal Server Error';
    
    // Convert Prisma unique constraint error
    if (err.code === 'P2002') {
      statusCode = 409;
      message = `Duplicate field value entered: ${err.meta.target.join(', ')}`;
    }
  }

  res.locals.errorMessage = err.message;

  const response = {
    ...apiResponse(statusCode, message),
    ...(err.errors?.length > 0 && { errors: err.errors }),
    ...(config.env === 'development' && { stack: err.stack }),
  };

  if (config.env === 'production' && statusCode === 500) {
    response.message = 'Internal Server Error';
  }

  if (statusCode === 500) {
    logger.error(`${req.method} ${req.originalUrl} - ${err.message}`, { stack: err.stack });
  }

  res.status(statusCode).send(response);
};

module.exports = errorHandler;
