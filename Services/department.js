const departmentDao = require('../Dao/department');

module.exports.CreateDepartment = (receivedData, callback) => {
  departmentDao.CreateDepartment(receivedData, function (err, data) {
    if (err) {
      callback(err);
    } else {
      callback(null, data);
    }
  });
};

module.exports.GetDepartment = (requestData, callback) => {
  departmentDao.GetDepartment(requestData, function (err, data) {
    if (err) {
      callback(err);
    } else {
      callback(null, data);
    }
  });
};

module.exports.UpdateDepartment = (id, receivedData, callback) => {
  departmentDao.UpdateDepartment(id, receivedData, function (err, data) {
    if (err) {
      callback(err);
    } else {
      callback(null, data);
    }
  });
};

module.exports.DeleteDepartment = (id, callback) => {
  departmentDao.DeleteDepartment(id, function (err, data) {
    if (err) {
      callback(err);
    } else {
      callback(null, data);
    }
  });
};
