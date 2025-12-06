const priorityDao = require('../Dao/priority');

module.exports.CreatePriority = (receivedData, callback) => {
  priorityDao.CreatePriority(receivedData, function (err, data) {
    if (err) {
      callback(err);
    } else {
      callback(null, data);
    }
  });
};

module.exports.GetPriority = (requestData, callback) => {
  priorityDao.GetPriority(requestData, function (err, data) {
    if (err) {
      callback(err);
    } else {
      callback(null, data);
    }
  });
};

module.exports.UpdatePriority = (id, receivedData, callback) => {
  priorityDao.UpdatePriority(id, receivedData, function (err, data) {
    if (err) {
      callback(err);
    } else {
      callback(null, data);
    }
  });
};

module.exports.DeletePriority = (id, callback) => {
  priorityDao.DeletePriority(id, function (err, data) {
    if (err) {
      callback(err);
    } else {
      callback(null, data);
    }
  });
};
