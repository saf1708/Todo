//import the model
const Todo = require("../models/Todo");

//define the route handler
exports.getTodo = async(req, res) =>{
    try{
            //fetch all todo items from database
            const todos = await Todo.find({});

            //update response
            res.status(200)
            .json({
                success:true,
                data:todos,
                message:"Entire todo data is fetched"
            })


    }

    catch(err){
                
        console.error(err);
        res.status(500)
        .json({
            success:false,
            err:err.message,
            message:"Server error"
        })
    }
}