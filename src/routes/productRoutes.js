const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware');
const { getProduct } = require('../controllers/productController');

const router = express.Router()


//get all 
router.get('/getAll', getProduct)



module.exports = router

