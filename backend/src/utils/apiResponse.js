/**
 * Formats standard success API response
 * @param {number} statusCode
 * @param {string} message
 * @param {object|array} data
 * @param {object} meta
 * @returns {object} Formatted response object
 */
const apiResponse = (statusCode, message, data = null, meta = null) => {
  const response = {
    success: statusCode < 400,
    message,
  };

  if (data !== null) {
    response.data = data;
  }

  if (meta !== null) {
    response.meta = meta;
  }

  return response;
};

module.exports = apiResponse;
