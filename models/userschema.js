const mongoose = require("mongoose");

let userschema = mongoose.Schema({

    name:{
        type : String,
        required:true
    },
    email:{
        type : String,
        required:true
    },
    mobileno : {
        type: Number,
        required:true
    },
    msg:{
        type:String,
        required:false
    }
});

let usermodel = mongoose.model("usertable" , userschema);

module.exports = usermodel;