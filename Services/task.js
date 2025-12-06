const taskDao = require("../Dao/task")

module.exports.CreateTask = (receivedData , callback) => {
    taskDao.CreateTask(receivedData , function(err , data){
        if(err){
            callback(err)
        }else{
            callback(null , data)
        }
    })
}

module.exports.GetTask = (requestData , callback) => {
   taskDao.GetTask(requestData , function(err , data){
        if(err){
            callback(err)
        }else{
            callback(null , data)
        }
    })
}

module.exports.UpdateTask = (id,receivedData , callback) => {
   taskDao.UbdateTask(receivedData, id, function(err , data){
        if(err){
            callback(err)
        }else{
            callback(null , data)
        }
    })
}

module.exports.DeleteTask = (id,callback) => {
   taskDao.DeleteTask(id,function(err , data){
        if(err){
            callback(err)
        }else{
            callback(null , data)
        }
    })
}

