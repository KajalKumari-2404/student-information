const studentModel = require("../models/studentModel");
const redis = require("../config/redis");

// CREATE STUDENT
const createStudentController = async (req, res) => {
  try {
    const {
      name,
      rollNumber,
      email,
      phone,
      course,
      semester
    } = req.body;

    if (!name || !rollNumber || !email || !phone || !course || !semester) {
      return res.status(400).send({
        success: false,
        message: "Provide all fields"
      });
    }

    const newStudent = new studentModel({
      name,
      rollNumber,
      email,
      phone,
      course,
      semester
    });

    await newStudent.save();

    // Student create hone ke baad old cache delete
    await redis.del("students:all");

    res.status(200).send({
      success: true,
      message: "Student created successfully"
    });

  } catch (error) {
    console.log(error);

    res.status(500).send({
      success: false,
      message: "Error in create student api",
      error
    });
  }
};


// GET ALL STUDENTS + REDIS CACHE
const getAllStudentController = async (req, res) => {
  try {

    // 1️⃣ Pehle Redis check karo
    const cachedStudents = await redis.get("students:all");

    if (cachedStudents) {
      return res.status(200).send({
        success: true,
        source: "redis",
        message: "Students fetched from Redis",
        students: JSON.parse(cachedStudents)
      });
    }

    // 2️⃣ Redis me data nahi mila → MongoDB
    const students = await studentModel.find({});

    if (!students || students.length === 0) {
      return res.status(404).send({
        success: false,
        message: "No students found"
      });
    }

    // 3️⃣ MongoDB ka data Redis me save karo
    await redis.set(
      "students:all",
      JSON.stringify(students),
      {
        EX: 300
      }
    );

    // 4️⃣ Response
    res.status(200).send({
      success: true,
      source: "mongodb",
      message: "Students fetched from MongoDB",
      students
    });

  } catch (error) {

    console.log(error);

    res.status(500).send({
      success: false,
      message: "Error in get all student api",
      error
    });
  }
};


// UPDATE STUDENT
const updateStudentController = async (req, res) => {
  try {

    const { id } = req.params;
    const { name, email } = req.body;

    const updateStudent = await studentModel.findByIdAndUpdate(
      id,
      { name, email },
      { new: true }
    );

    if (!updateStudent) {
      return res.status(404).send({
        success: false,
        message: "Student not found"
      });
    }

    // Update ke baad old Redis cache delete
    await redis.del("students:all");

    res.status(200).send({
      success: true,
      message: "Student updated successfully"
    });

  } catch (error) {

    console.log(error);

    res.status(500).send({
      success: false,
      message: "Error in update student api",
      error
    });
  }
};


// DELETE STUDENT
const deleteStudentController = async (req, res) => {
  try {

    const { id } = req.params;

    if (!id) {
      return res.status(400).send({
        success: false,
        message: "Please provide student id"
      });
    }

    await studentModel.findByIdAndDelete(id);

    // Delete ke baad old Redis cache delete
    await redis.del("students:all");

    res.status(200).send({
      success: true,
      message: "Student deleted successfully"
    });

  } catch (error) {

    console.log(error);

    res.status(500).send({
      success: false,
      message: "Error in delete student api",
      error
    });
  }
};


module.exports = {
  createStudentController,
  getAllStudentController,
  updateStudentController,
  deleteStudentController
};