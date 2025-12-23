const mg=require("mongoose")
const student=mg.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        trim:true,
        unique:true,
        
    },
    studentID:{
        type:String,
        required:true,
        trim:true,
        unique:true,
        maxlength:[10,"Student ID must contain 10 characters"]//for num max
    },
    password:{
        type:String,
        required:true,
        trim:true
    },
    busId:{
        type:mg.Schema.Types.ObjectId,
        ref:"Bus",
        required:true,
    },
    gender:{
        type:String,
        required:true,
        enum:["male","female","others"],
        trim:true
    },
    area:{
        type:String,
        required:true,
        trim:true,
    },
    startTiming:{
        type:Date,
        required:true,
        default:Date.now
    },
    exitTiming:{
        type:Date,
        required:true,
        default:Date.now
    }

})
const Student=mg.model("Student",student)
const driver=mg.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    busId:{
        type:mg.Schema.Types.ObjectId,
        ref:"Bus",
        required:true,
    },
     password:{
        type:String,
        required:true,
        trim:true
    },
    mobileno:{
        type:Number,
        required:true,
        max:[10,"Phone number must contain 10 digits"]
    }

})
const Driver=mg.model("Driver",driver)

const setting=mg.Schema({
    theme:{
        type:String,
        enum:["light","dark"],
        trim:true
    },
    alert:{
        type:String,
        enum:["on","off"],
        trim:true
    },
    voiceAssistance:{
        type:String,
        enum:["on","off"],
        trim:true
    },
    studentId:{
        type:mg.Schema.Types.ObjectId,
        ref:"Student",
        required:true,
    }
})
const Settings=mg.model("Settings",setting)
const bus=mg.Schema({
    busNo:{
        type:Number,
        required:true,
        unique:true,
        max:100,
        min:1
    },
    capacity:{
        type:Number,
        required:true,
    },
    
    driverId:{
        type:mg.Schema.Types.ObjectId,
        ref:"Driver",
        unique:true,
        
    },
    routeId:{
        type:mg.Schema.Types.ObjectId,
        ref:"Route",
        
    },
    active:{
        type:Boolean,
        required:true,
        enum:["yes","no"],
        trim:true
    },

    startTiming:{
        type:Date,
        required:true,
        default:Date.now
    },
    ExitTiming:{
        type:Date,
        required:true,
        default:Date.now
    }
})
const Bus=mg.model("Bus",bus)

module.exports={Student,Driver,Bus,Settings}
