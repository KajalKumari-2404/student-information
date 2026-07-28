const studentModel = require("../models/studentModel")


const createStudentController = async (req,res) => {
    try {
      const { name, rollNumber, email, phone, course, semester} = req.body
      if(!name || !rollNumber || !email || !phone || !course || !semester ){
        return res.status(500).send({
            success:false,
            message:'provide all fields'
        })
    }
    
    const newStudent = new studentModel({
        name,
         rollNumber,
          email,
           phone,
            course,
             semester
    });

    await newStudent.save()

    res.status(200).send({
        success:true,
        message:'student created successfully'
    });
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error in create student api',
            error
        })
    }
};

//get all
const getAllStudentController = async (req,res) => {
    try {
      const students = await studentModel.find({})
      if(!students){
        return res.status(404).send({
            success:false,
            message:'Please provide student api'
        })
      }
      res.status(200).send({
        success:true,
        message:'get students api successfully',
        students
      })
    } catch(error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error in get all api',
            error
        })
    }
};


// update student information
const updateStudentController = async (req,res) => {
    try {
      const {id} = req.params
      const {name,email} = req.body
      const updateStudent = await studentModel.findByIdAndUpdate(id,{name,email})
      if(!updateStudent){
        return res.status(404).send({
            success:false,
            message:'Provide update student api'
        })
      }
      res.status(200).send({
        success:true,
        message:'Student updated successfully'
      })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error in update student api',
            error
        })
    }
};


//delete student information
const deleteStudentController = async (req,res) => {
    try {
      const {id} = req.params
      if(!id){
        return res.status(404).send({
            success:false,
            message:'Please provide student id'
        })
      }
      await studentModel.findByIdAndDelete(id)
      res.status(200).send({
        success:true,
        message:'student deleted successfully'
      })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error in delete student api',
            error
        })
    }
};


module.exports = { createStudentController, getAllStudentController, updateStudentController, deleteStudentController };