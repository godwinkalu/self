const router = require("express").Router()

const {CreateTask}= require("../controller/taskcontroller")

router.post("/post/:userId",CreateTask)


module.exports = router