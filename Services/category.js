
const categoryDao = require('../Dao/category');

module.exports.CreateCategory = (receivedData, callback) => {
  categoryDao.CreateCategory(receivedData, function (err, data) {
    if (err) {
      callback(err);
    } else {
      callback(null, data);
    }
  });
};

module.exports.GetCategory = (requestData, callback) => {
  categoryDao.GetCategory(requestData, function (err, data) {
    if (err) {
      callback(err);
    } else {
      callback(null, data);
    }
  });
};

module.exports.UpdateCategory = (id, receivedData, callback) => {
  categoryDao.UpdateCategory(id, receivedData, function (err, data) {
    if (err) {
      callback(err);
    } else {
      callback(null, data);
    }
  });
};

module.exports.DeleteCategory = (id, callback) => {
  categoryDao.DeleteCategory(id, function (err, data) {
    if (err) {
      callback(err);
    } else {
      callback(null, data);
    }
  });
};
