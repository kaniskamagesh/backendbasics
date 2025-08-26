let data=[]
function getstudentbyrollno(req,res){
  console.log("[INFO]entered into get student by rollno")
  const rollnum=req.body.rollnum
  const student=data.find(student=>student.rollnum===rollnum)
  if(student){
    console.log("[SUCCESS]student found")
    res.status(299).send(student)
  }
  else{
    console.log("[ERROR]student not found")
  }
}
function getallstudents(req,res){
     console.log("[INFO]entered into get all students")
    res.send(data)
}
function insertdata(req, res) {
  console.log("[INFO]entered into indert data..")
  let isduplicate = checkifdataispresent(req.body.rollnum)
  if (!isduplicate) {
    console.log("[INFO]no duplicate found")
    data.push(req.body)
    console.log(data)
    console.log("[SUCCESS] data inserted successfully")
    res.send("data received")
  }
  else {
    console.log("[INFO] duplicate data found" )
    res.send("record already exists")
  }
}
function checkifdataispresent(rollnum) {
  for (let i of data) {
    if (i.rollnum == rollnum) {
      return true
    } 
    return false
  }
}

function deletestudent(req, res) {
    let rollnum = req.body.rollnum;
    let index = data.findIndex(s => s.rollnum === rollnum);

    if (index !== -1) {
        data. splice(index, 1);
        res.send("Student Deleted");
    } else {
        res.status(404).send("Student Not Found");
      }
} 

function editstudent(req, res) {
    let rollnum = req.body.rollnum;
    let index = data.findIndex(s => s.rollnum === rollnum);

    if (index !== -1) {
        data[index] = req.body;
        res.send("Student Updated");
    } else {
        res.status(404).send("Student Not Found");
    }
}
module.exports={getstudentbyrollno,insertdata,deletestudent,getallstudents,editstudent}
