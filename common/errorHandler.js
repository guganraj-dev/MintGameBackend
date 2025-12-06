const somethingWentWrong = "Something Went Wrong";
const successMsg = "Everything fine"

module.exports.failure = (received, res, statusCode = 500) => {
  let status = received?.statusCode || statusCode;
  
  // Ensure we have a proper error object
  const errorResponse = {
    error: true,
    message: received?.message || somethingWentWrong,
    ...received,
  };
  
  // Remove statusCode from the response body to avoid duplication
  delete errorResponse.statusCode;
  
  return res.status(status).json(errorResponse);
};

module.exports.success = (received, res, statusCode = 200) => {
  let status = received?.statusCode || statusCode;
  
  // Ensure we have a proper success object
  const successResponse = {
    error: false,
    message: received?.message || successMsg,
    ...received,
  };
  
  // Remove statusCode from the response body to avoid duplication
  delete successResponse.statusCode;
  
  return res.status(status).json(successResponse);
};


