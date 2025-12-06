const { success, failure } = require("../common/errorHandler");
const categoryService = require("../Services/category");

module.exports.CreateCategory = (req, res) => {
  const receivedData = req.body;
  // Handle images if present
  if (req.files && req.files.length > 0) {
    receivedData.images = req.files.map((file) => file.filename);
  }
  categoryService.CreateCategory(receivedData, function (err, data) {
    if (err) {
      failure(err, res);
    } else {
      success(data, res);
    }
  });
};

module.exports.GetCategory = (req, res) => {
  const requestData = req.query;
  categoryService.GetCategory(requestData, function (err, data) {
    if (err) {
      failure(err, res);
    } else {
      success(data, res);
    }
  });
};

module.exports.UpdateCategory = (req, res) => {
  const receivedData = req.body;
  const { id } = req.params;
  // Handle images if present
  if (req.files && req.files.length > 0) {
    receivedData.images = req.files.map((file) => file.filename);
  }
  categoryService.UpdateCategory(id, receivedData, function (err, data) {
    if (err) {
      failure(err, res);
    } else {
      success(data, res);
    }
  });
};

module.exports.DeleteCategory = (req, res) => {
  const { id } = req.params;
  categoryService.DeleteCategory(id, function (err, data) {
    if (err) {
      failure(err, res);
    } else {
      success(data, res);
    }
  });
};
