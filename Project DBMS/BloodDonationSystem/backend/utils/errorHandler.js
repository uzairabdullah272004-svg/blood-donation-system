// utils/errorHandler.js
function handleServerError(res, error, context = 'Server Error') {
  console.error(`${context}:`, error.message || error);
  return res.status(500).json({
    success: false,
    message: "Something went wrong. Please try again later."
  });
}

module.exports = { handleServerError };
