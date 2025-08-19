const db=require('./DB');
const express=require('express');
const cors=require('cors');
const rSchema = require('./registerSchema');
const app=express();

db();

app.use(cors());
app.use(express.json);

app.post("/register",(req,res)=>{
    const {name,email,password}=req.body;
    console.log(email);

    const newUser= new rSchema ({name,email,password});
     newUser.save();
    console.log("Registered Successfully!");
})
const check=()=>{
    console.log("port is running");
}

app.listen(5000,check());

// const newUser = new User({ name, email, password });
// await newUser.save(); // OR
// await User.create({ name, email, password });
