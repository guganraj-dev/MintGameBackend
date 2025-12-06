const { success, failure } = require("../common/errorHandler");
const priorityService = require("../Services/priority");

module.exports.CreatePriority = (req, res) => {
  const receivedData = req.body;
  priorityService.CreatePriority(receivedData, function (err, data) {
    if (err) {
      failure(err, res);
    } else {
      success(data, res);
    }
  });
};

module.exports.GetPriority = (req, res) => {
  const requestData = req.query;
  priorityService.GetPriority(requestData, function (err, data) {
    if (err) {
      failure(err, res);
    } else {
      success(data, res);
    }
  });
};

module.exports.UpdatePriority = (req, res) => {
  const receivedData = req.body;
  const { id } = req.params;
  priorityService.UpdatePriority(id, receivedData, function (err, data) {
    if (err) {
      failure(err, res);
    } else {
      success(data, res);
    }
  });
};

module.exports.DeletePriority = (req, res) => {
  const { id } = req.params;
  priorityService.DeletePriority(id, function (err, data) {
    if (err) {
      failure(err, res);
    } else {
      success(data, res);
    }
  });
};
