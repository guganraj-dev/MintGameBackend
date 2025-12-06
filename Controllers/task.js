const { success , failure } = require("../common/errorHandler")
const taskService = require("../Services/task")

module.exports.CreateTask = (req , res) => {
    const receivedData = req.body
    taskService.CreateTask(receivedData , function(err , data){
        if(err){
            failure(err , res)
        }else{
            success(data , res)
        }
    })
}

module.exports.GetTask = async (req , res) => {
    const requestData = req.query
    taskService.GetTask(requestData , function(err , data){
        if(err){
            failure(err , res)
        }else{
            // Return data in the format expected by frontend
            success({
                data: data.data || [],
                totalCount: data.totalCount || 0,
                message: data.message || 'Tasks fetched successfully'
            } , res)
        }
    })
}

module.exports.UpdateTask = async (req , res) => {
    const receivedData = req.body
    const {id}=req.params;
    taskService.UpdateTask(id,receivedData , function(err , data){
        if(err){
            failure(err , res)
        }else{
            success(data , res)
        }
    })
}

module.exports.DeleteTask = async (req , res) => {
    const {id}=req.params;
    taskService.DeleteTask(id, function(err , data){
        if(err){
            failure(err , res)
        }else{
            success(data , res)
        }
    })
}


