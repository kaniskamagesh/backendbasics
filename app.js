const express = require('express')
const controller=require('./controller')
const app = express()
app.use(express.json())
app.post("/insert", controller.insertdata)
app.get('/getallstudents',controller.getallstudents)
app.get('/getstudentbybyrollno',controller.getstudentbyrollno)
app.delete("/deletestudent",controller.deletestudent)
app.put("/editstudent",controller.editstudent)
app.listen(3000, () => {
  console.log("server running on port 3000")
})

