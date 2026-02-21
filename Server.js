const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

/* ======================
   MongoDB Connect
====================== */
mongoose.connect("mongodb://127.0.0.1:27017/schoolDB")
.then(()=> console.log("MongoDB Connected ✅"))
.catch(err => console.log(err));

/* ======================
   Schema + Model
====================== */
const studentSchema = new mongoose.Schema({
  name: String,
  age: Number,
  email: String
});

const Student = mongoose.model("Student", studentSchema);

/* ======================
   CRUD APIs
====================== */

/* GET all students */
app.get("/students", async (req,res)=>{
  const data = await Student.find();
  res.json(data);
});

/* POST new student */
app.post("/students", async (req,res)=>{
  const data = await Student.create(req.body);
  res.json(data);
});

/* UPDATE student */
app.put("/students/:id", async (req,res)=>{
  const data = await Student.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new:true }
  );
  res.json(data);
});

/* DELETE student */
app.delete("/students/:id", async (req,res)=>{
  await Student.findByIdAndDelete(req.params.id);
  res.json({msg:"Deleted"});
});

/* ======================
   Server Start
====================== */
app.listen(5000, ()=>{
  console.log("Server running on port 5000 🚀");
});
