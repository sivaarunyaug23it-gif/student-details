const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// App config
const app = express();
const PORT = 5000;

// Middleware
app.use(express.json()); 
app.use(cors());         

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/schoolDB", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connected"))
.catch((err) => console.error("❌ MongoDB connection error:", err));

// Student Schema
const studentSchema = new mongoose.Schema({
    name: String,
    rollNo: String,
    department: String,
    marks: Number,
});

// Model
const Student = mongoose.model("Student", studentSchema);

// Routes
app.get("/", (req, res) => {
    res.send("Welcome to Student Management Backend!");
});

// GET all students
app.get("/students", async (req, res) => {
    const students = await Student.find();
    res.json(students);
});

// POST add new student
app.post("/students", async (req, res) => {
    const { name, rollNo, department, marks } = req.body;
    const newStudent = new Student({ name, rollNo, department, marks });
    await newStudent.save();
    res.json({ message: "Student added successfully", student: newStudent });
});

// PUT update student
app.put("/students/:id", async (req, res) => {
    const { id } = req.params;
    const updatedStudent = await Student.findByIdAndUpdate(id, req.body, { new: true });
    res.json(updatedStudent);
});

// DELETE student
app.delete("/students/:id", async (req, res) => {
    const { id } = req.params;
    await Student.findByIdAndDelete(id);
    res.json({ message: "Student deleted successfully" });
});

// Start server
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
