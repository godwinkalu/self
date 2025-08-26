const {userTable} = require("../models")

exports.CreateUser = async (req,res)=>{
  const data = req.body
  try {
   const newUser = await userTable.create(data) 
    return res.status(201).json({
      message:"user successfully created",
      data:newUser
    })

  } catch (error) {
    res.status(500).json({
      message:"internal server error",
      error:error.message
    })
  }
}

exports.getALLUsers = async(req,res)=>{

  try {
   const data = await userTable.findAll()

   res.status(200).json({
    message:"All Users Avallable",
    data:data
   })  
  } catch (error) {
    res.status(500).json({
      message:"cannot get all users",
      error:error.message
    })
  }
}

exports.updateUser = async(req,res)=>{
   const{id}=req.params
   const data = req.body
  try {
    const finduser = await userTable.findByPk(id)
    if(!finduser)  {
        res.status(404).json({
    message: "user not found"
   })
    }
 

   const updateUser = await finduser.update(data)
   res.status(200).json({
    message:"update user sucessfully",
    data:updateUser
   })
  } catch (error) {
    res.status(500).json({
      message:"error updating a user",
      error:error.message
    })
  }
}


exports.deleteUser = async (req,res)=>{
 const {id} = req.params
try {
  const deleteOneuser  = await  userTable.findByPk(id)
  if(!deleteOneuser){
    return res.status(404).json({
      message:"deleteuser not found"
    })
  }
const deleteUser = await deleteOneuser.destroy()
return res.status(200).json({ 
  message: "deleted one user  sucessfully",
  data:deleteUser
})

} catch (error) {
  res.status(500).json({
    message:"error deleting User",
    error:error.message
  })
}
}