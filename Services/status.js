const statusDao = require('../Dao/status');

module.exports.CreateStatus = (receivedData, callback) => {
  statusDao.CreateStatus(receivedData, function (err, data) {
    if (err) {
      callback(err);
    } else {
      callback(null, data);
    }
  });
};

module.exports.GetStatus = (requestData, callback) => {
  statusDao.GetStatus(requestData, function (err, data) {
    if (err) {
      callback(err);
    } else {
      callback(null, data);
    }
  });
};

module.exports.UpdateStatus = (id, receivedData, callback) => {
  statusDao.UpdateStatus(id, receivedData, function (err, data) {
    if (err) {
      callback(err);
    } else {
      callback(null, data);
    }
  });
};

module.exports.DeleteStatus = (id, callback) => {
  statusDao.DeleteStatus(id, function (err, data) {
    if (err) {
      callback(err);
    } else {
      callback(null, data);
    }
  });
};
