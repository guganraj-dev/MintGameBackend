const Priority = require('../model/priority');

module.exports.CreatePriority = async (receivedData, callback) => {
  try {
    const matchingData = await Priority.findOne({ name: receivedData?.name });
    if (matchingData) {
      return callback(null, {
        error: true,
        message: "Priority already exists",
      });
    }
    const res = await Priority.create({ ...receivedData });
    callback(null, {
      data: res,
      message: "Priority created",
      error: false,
    });
  } catch (err) {
    callback({
      message: "problem on create priority",
      error: true,
    });
  }
};

module.exports.GetPriority = async (requestData, callback) => {
  try {
    const priorities = await Priority.find({ isActive: true }).sort({ createdAt: -1 });
    callback(null, {
      data: priorities,
      message: "Priorities fetched successfully",
      error: false,
    });
  } catch (err) {
    callback({
      message: "problem on get priorities",
      error: true,
    });
  }
};

module.exports.UpdatePriority = async (id, receivedData, callback) => {
  try {
    const priority = await Priority.findByIdAndUpdate(id, receivedData, { new: true });
    if (!priority) {
      return callback(null, {
        error: true,
        message: "Priority not found",
      });
    }
    callback(null, {
      data: priority,
      message: "Priority updated successfully",
      error: false,
    });
  } catch (err) {
    callback({
      message: "problem on update priority",
      error: true,
    });
  }
};

module.exports.DeletePriority = async (id, callback) => {
  try {
    const priority = await Priority.findByIdAndUpdate(id, { isActive: false }, { new: true });
    if (!priority) {
      return callback(null, {
        error: true,
        message: "Priority not found",
      });
    }
    callback(null, {
      data: priority,
      message: "Priority deleted successfully",
      error: false,
    });
  } catch (err) {
    callback({
      message: "problem on delete priority",
      error: true,
    });
  }
};
