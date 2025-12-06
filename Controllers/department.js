const { success, failure } = require("../common/errorHandler");
const departmentService = require("../Services/department");

module.exports.CreateDepartment = (req, res) => {
  const receivedData = req.body;
  departmentService.CreateDepartment(receivedData, function (err, data) {
    if (err) {
      failure(err, res);
    } else {
      success(data, res);
    }
  });
};

module.exports.GetDepartment = (req, res) => {
  const requestData = req.query;
  departmentService.GetDepartment(requestData, function (err, data) {
    if (err) {
      failure(err, res);
    } else {
      success(data, res);
    }
  });
};

module.exports.UpdateDepartment = (req, res) => {
  const receivedData = req.body;
  const { id } = req.params;
  departmentService.UpdateDepartment(id, receivedData, function (err, data) {
    if (err) {
      failure(err, res);
    } else {
      success(data, res);
    }
  });
};

module.exports.DeleteDepartment = (req, res) => {
  const { id } = req.params;
  departmentService.DeleteDepartment(id, function (err, data) {
    if (err) {
      failure(err, res);
    } else {
      success(data, res);
    }
  });
};
