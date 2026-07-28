const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware');
const { createStudentController, getAllStudentController, updateStudentController, deleteStudentController } = require('../controllers/studentController');

const router = express.Router()

// routes
router.post('/create', createStudentController)

//get all 
router.get('/getAll', getAllStudentController)


//update student information
router.put('/update/:id', updateStudentController)

//delete student information
router.delete('/delete/:id', deleteStudentController)


module.exports = router

