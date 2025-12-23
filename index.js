const express = require("express");
const mongoose = require("mongoose");
const usermodel = require("./models/userschema");
const app = express();
require("dotenv").config();

app.use(express.json());
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));


app.set("view engine", "ejs");

app.get("/form" ,(req,res)=>{
    res.render("index");
});

app.get("/submitted" ,(req,res)=>{
    res.render("sucess");
});


//Create
app.post("/form" , async (req,res)=>{
    let {name , email , mobileno , message} = req.body;
   let userdetail = new usermodel({
    name : name ,
    email : email ,
    mobileno : mobileno ,
    msg : message
   });

   await userdetail.save();
    res.redirect("/submitted");
});


//Read
app.get("/view", async (req ,res)=>{
    const view =  await usermodel.find()
    res.render("read" , {view})
});

//Update
// Open edit page
app.get("/edit/:id", async (req, res) => {
    const user = await usermodel.findById(req.params.id);
    res.render("edit", { user });
});

//actual update
// Update user
app.post("/update/:id", async (req, res) => {
    const { name, email, mobileno, message } = req.body;

    await usermodel.findByIdAndUpdate(req.params.id, {
        name,
        email,
        mobileno,
        msg: message
    });

    res.redirect("/view");
});


//Delete
app.post("/delete/:id", async (req,res)=>{
 await usermodel.findByIdAndDelete(req.params.id);
 res.redirect("/view");[0

 ]
});

mongoose.connect(process.env.mydburl).then(()=>{
    console.log("Database connected!")
});



app.listen("8000" , ()=>{
    console.log("Server is running!")
});


