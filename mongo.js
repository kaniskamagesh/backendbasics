const express=require("express")
const mongoose=require("mongoose")
const app=express()

app.use(express.json())

mongoose.connect("mongodb://127.0.0.1:27017/studentdb")
.then(()=> console.log("mongodb connected"))
.catch(err=>console.log("db coonection error",err))

const studentSchema = new mongoose.Schema({
  name: String,
  age: Number,
  department: String,
  rollNo: String 
});

const Student = mongoose.model("Student",studentSchema);

app.post("/insert", async (req, res) => {
  const { name, age, department, rollNo } = req.body;

  const newStudent = new Student({ name, age, department, rollNo });

  try {
    await newStudent.save();
    res.status(201).send("Student inserted");
  } catch (error) {
    res.status(400).send("Error inserting student");
  }
});

app.get('/getAllStudents', async (req, res) => {
  try {
    const data = await Student.find();
    res.send(data);
  } catch (error) {
    res.status(500).send("Error fetching students");
  }
});

app.get('/getStudentByRollNo', async (req, res) => {
  try {
    const { rollNo } = req.body;
    const data = await Student.findOne({ rollNo });

    if (data) {
      res.send(data);
    } else {
      res.status(404).send("Student not found");
    }
  } catch (error) {
    res.status(500).send("Error fetching students");
  }
});
 
app.delete('/deleteStudentByRollNO', async (req, res) => {
    const { rollNo } = req.body;

    try {
        const deletedStudent = await Student.findOneAndDelete({ rollNo });
        console.log(deletedStudent, rollNo);

        if (deletedStudent) {
            res.send("Student deleted");
        } else {
            res.status(404).send("Student not found");
        }
    } catch (err) {
        res.send("Error in deleting student");
    }
});

//delete using params
// app.get('/getStudentByRollNo/:rollNo', async (req, res) => {
//   try {
//     const { rollNo } = req.params;
//     const data = await Student.findOne({ rollNo });

//     if (data) {
//       res.send(data);
//     } else {
//       res.status(404).send("Student not found");
//     } 
//   } catch (error) {
//     res.status(500).send("Error fetching students");
//   }
// });
app.listen(3000);