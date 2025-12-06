const { success, failure } = require("../common/errorHandler");
const statusService = require("../Services/status");

module.exports.CreateStatus = (req, res) => {
  const receivedData = req.body;
  statusService.CreateStatus(receivedData, function (err, data) {
    if (err) {
      failure(err, res);
    } else {
      success(data, res);
    }
  });
};

module.exports.GetStatus = (req, res) => {
  const requestData = req.query;
  statusService.GetStatus(requestData, function (err, data) {
    if (err) {
      failure(err, res);
    } else {
      success(data, res);
    }
  });
};

module.exports.UpdateStatus = (req, res) => {
  const receivedData = req.body;
  const { id } = req.params;
  statusService.UpdateStatus(id, receivedData, function (err, data) {
    if (err) {
      failure(err, res);
    } else {
      success(data, res);
    }
  });
};

module.exports.DeleteStatus = (req, res) => {
  const { id } = req.params;
  statusService.DeleteStatus(id, function (err, data) {
    if (err) {
      failure(err, res);
    } else {
      success(data, res);
    }
  });
};
