const { default: mongoose } = require("mongoose");
const taskModel = require("../model/task");

module.exports.CreateTask = async (receivedData, callback) => {
  try {
    const matchingData = await taskModel.findOne({
      taskName: receivedData?.taskName,
    });

    if (matchingData) {
      return callback(null, {
        error: true,
        message: "Task already exists",
      });
    }

    const res = await taskModel.create({ ...receivedData });
    callback(null, {
      data: res,
      message: "Task created",
      error: false,
    });
  } catch (err) {
    console.log("problem on create task ✨", err);
    callback({
      message: "problem on create task",
      error: true,
    });
  }
};

module.exports.GetTask = async (receivedData, callback) => {
  let query = { isActive: true };
  let { sort, limit, page, search } = receivedData;

  sort = sort?.includes("-")
    ? { [sort.replace("-", "")]: -1 }
    : sort
    ? { [sort]: 1 }
    : { _id: -1 };

  const escapeRegex = (string) => {
    return string.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&");
  };

  if (search) {
    const regex = new RegExp(escapeRegex(search), "i");
    query["$or"] = [
      { taskName: regex },
      { taskShortName: regex },
      { description: regex },
    ];
  }

  const currentPage = page !== undefined ? Number(page) || 1 : 1;
  const itemsPerPage = limit !== undefined ? Number(limit) : 0;
  const skip = (currentPage - 1) * itemsPerPage;

  try {
    const pipeline = [
      { $match: query },
      {
        $facet: {
          data: [
            { $sort: sort },
            ...(itemsPerPage
              ? [{ $skip: skip }, { $limit: itemsPerPage }]
              : []),
          ],
          totalCount: [{ $count: "count" }],
        },
      },
    ];

    const result = await taskModel.aggregate(pipeline);

    const data = result[0]?.data || [];
    const totalCount = result[0]?.totalCount?.[0]?.count || 0;

    callback(null, {
      data,
      message: "Fetch task data complete",
      error: false,
      totalCount,
    });
  } catch (err) {
    console.log("problem on get task ✨", err);
    callback({
      message: "problem on get task",
      error: true,
    });
  }
};

module.exports.UbdateTask = async (receivedData, id, callback) => {
  try {
    const matchingData = await taskModel.findOne({
      _id: { $ne: new mongoose.Types.ObjectId(id) },
      taskName: receivedData?.taskName,
    });

    if (matchingData) {
      return callback(null, {
        error: true,
        message: "Task already exists",
      });
    }

    const res = await taskModel.findOneAndUpdate(
      { _id: new mongoose.Types.ObjectId(id) },
      { ...receivedData },
      { new: true }
    );
    return callback(null, {
      error: false,
      message: "Task Updated successfully",
      data: res,
    });
  } catch (error) {
    console.log("problem on update task ✨", error);
    return callback({
      message: "problem on update task",
      error: true,
    });
  }
};

module.exports.DeleteTask = async (id, callback) => {
  try {
    let res = await taskModel.findOneAndUpdate(
      { _id: new mongoose.Types.ObjectId(id), isActive: true },
      { isActive: false }
    );
    if (!res) {
      return callback(null, {
        error: true,
        message: "Task Not Found",
      });
    }
    return callback(null, {
      error: false,
      message: "Task Deleted Successfully",
    });
  } catch (error) {
    console.log("problem on delete task ✨", error);
    return callback({
      message: "problem on delete task",
      error: true,
    });
  }
};


