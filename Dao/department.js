const Department = require('../model/department');

module.exports.CreateDepartment = async (receivedData, callback) => {
  try {
    const matchingData = await Department.findOne({ name: receivedData?.name });
    if (matchingData) {
      return callback(null, {
        error: true,
        message: "Department already exists",
      });
    }
    const res = await Department.create({ ...receivedData });
    callback(null, {
      data: res,
      message: "Department created",
      error: false,
    });
  } catch (err) {
    callback({
      message: "problem on create department",
      error: true,
    });
  }
};

module.exports.GetDepartment = async (requestData, callback) => {
  try {
    const departments = await Department.find({ isActive: true }).sort({ createdAt: -1 });
    callback(null, {
      data: departments,
      message: "Departments fetched successfully",
      error: false,
    });
  } catch (err) {
    callback({
      message: "problem on get departments",
      error: true,
    });
  }
};

module.exports.UpdateDepartment = async (id, receivedData, callback) => {
  try {
    const department = await Department.findByIdAndUpdate(id, receivedData, { new: true });
    if (!department) {
      return callback(null, {
        error: true,
        message: "Department not found",
      });
    }
    callback(null, {
      data: department,
      message: "Department updated successfully",
      error: false,
    });
  } catch (err) {
    callback({
      message: "problem on update department",
      error: true,
    });
  }
};

module.exports.DeleteDepartment = async (id, callback) => {
  try {
    const department = await Department.findByIdAndUpdate(id, { isActive: false }, { new: true });
    if (!department) {
      return callback(null, {
        error: true,
        message: "Department not found",
      });
    }
    callback(null, {
      data: department,
      message: "Department deleted successfully",
      error: false,
    });
  } catch (err) {
    callback({
      message: "problem on delete department",
      error: true,
    });
  }
};
