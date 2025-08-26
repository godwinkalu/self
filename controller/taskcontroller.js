const {tasktable} = require("../models")

exports.CreateTask = async (req,res)=>{
  const{userId}=req.params
const {title, dueDate}= req.body
try {
const newTask = await tasktable.create({userId,title, dueDate:new Date (dueDate) })
return res.status(201).json({
  message:"Task sucessfully created",
  data:newTask
})
} catch (error) {
  res.status(500).json({
    message:"INTERNAL SERVER ERROR",
    error:error.message
  })
}
}