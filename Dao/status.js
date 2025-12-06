const Status = require('../model/status');

module.exports.CreateStatus = async (receivedData, callback) => {
  try {
    const matchingData = await Status.findOne({ name: receivedData?.name });
    if (matchingData) {
      return callback(null, {
        error: true,
        message: "Status already exists",
      });
    }
    const res = await Status.create({ ...receivedData });
    callback(null, {
      data: res,
      message: "Status created",
      error: false,
    });
  } catch (err) {
    callback({
      message: "problem on create status",
      error: true,
    });
  }
};

module.exports.GetStatus = async (requestData, callback) => {
  try {
    const statuses = await Status.find({ isActive: true }).sort({ createdAt: 1 });
    callback(null, {
      data: statuses,
      message: "Statuses fetched successfully",
      error: false,
    });
  } catch (err) {
    callback({
      message: "problem on get statuses",
      error: true,
    });
  }
};

module.exports.UpdateStatus = async (id, receivedData, callback) => {
  try {
    const status = await Status.findByIdAndUpdate(id, receivedData, { new: true });
    if (!status) {
      return callback(null, {
        error: true,
        message: "Status not found",
      });
    }
    callback(null, {
      data: status,
      message: "Status updated successfully",
      error: false,
    });
  } catch (err) {
    callback({
      message: "problem on update status",
      error: true,
    });
  }
};

module.exports.DeleteStatus = async (id, callback) => {
  try {
    const status = await Status.findByIdAndUpdate(id, { isActive: false }, { new: true });
    if (!status) {
      return callback(null, {
        error: true,
        message: "Status not found",
      });
    }
    callback(null, {
      data: status,
      message: "Status deleted successfully",
      error: false,
    });
  } catch (err) {
    callback({
      message: "problem on delete status",
      error: true,
    });
  }
};
