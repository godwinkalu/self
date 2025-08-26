const express = require("express");
const app = express()
app.use(express.json());
const port = 5566


const userRoute = require("./Router/userRoute")
const taskRoute = require("./Router/taskRoute")
app.use(taskRoute)
app.use(userRoute)





app.listen(port, ()=>{
  console.log(`my server is running on port ${port}`)
})