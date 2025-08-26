const router= require("express").Router()

const {CreateUser,getALLUsers,updateUser,deleteUser}= require("../controller/userController")

router.post("/post",CreateUser)
router.get("/getall",getALLUsers)
router.put("/update/:id",updateUser)
router.delete("/delete/:id",deleteUser)


module.exports = router