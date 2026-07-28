const mongoose= require('mongoose')
//schema
const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:[true, 'Name is required']
    },
    rollNumber:{
        type:Number,
        required:[true, "rollnumber is required"]
    },
    email:{
        type:String,
        required:[true, 'email is required'],
    },
    phone:{
        type:String,
        required:[true, 'phone number is required']
    },
    course:{
        type:String,
        required:[true,'course is required']
    },
    semester:{
        type:String,
        required:[true,'semester is required']
    }
    
    
},
{ timestamps:true }
);


module.exports = mongoose.model('user', userSchema)