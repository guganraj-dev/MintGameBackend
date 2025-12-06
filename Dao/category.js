const Category = require('../model/category');

module.exports.CreateCategory = async (receivedData, callback) => {
    console.log("Received Data in DAO:", receivedData);
  try {
    const matchingData = await Category.findOne({ name: receivedData?.name });
    if (matchingData) {
      return callback(null, {
        error: true,
        message: "Category already exists",
      });
    }
    const res = await Category.create({ ...receivedData });
    callback(null, {
      data: res,
      message: "Category created",
      error: false,
    });
  } catch (err) {
    callback({
      message: "problem on create category",
      error: true,
    });
  }
};

module.exports.GetCategory = async (requestData, callback) => {
  try {
    const filter = { isActive: true };
    if (requestData && requestData.levelId) {
      filter.levelId = requestData.levelId;
    }
    const categories = await Category.find(filter).sort({ createdAt: -1 });
    callback(null, {
      data: categories,
      message: "Categories fetched successfully",
      error: false,
    });
  } catch (err) {
    callback({
      message: "problem on get categories",
      error: true,
    });
  }
};

module.exports.UpdateCategory = async (id, receivedData, callback) => {
  try {
    const category = await Category.findByIdAndUpdate(id, receivedData, { new: true });
    if (!category) {
      return callback(null, {
        error: true,
        message: "Category not found",
      });
    }
    callback(null, {
      data: category,
      message: "Category updated successfully",
      error: false,
    });
  } catch (err) {
    callback({
      message: "problem on update category",
      error: true,
    });
  }
};

module.exports.DeleteCategory = async (id, callback) => {
  try {
    const category = await Category.findByIdAndUpdate(id, { isActive: false }, { new: true });
    if (!category) {
      return callback(null, {
        error: true,
        message: "Category not found",
      });
    }
    callback(null, {
      data: category,
      message: "Category deleted successfully",
      error: false,
    });
  } catch (err) {
    callback({
      message: "problem on delete category",
      error: true,
    });
  }
};
