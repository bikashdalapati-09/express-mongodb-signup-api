const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json())

mongoose.connect("mongodb+srv://admin:admin%402025@cluster0.qnokikm.mongodb.net/newUser")

const User = mongoose.model('users' , {name : String, email : String, password : String});


app.post("/signup",async function(req, res){
    const name = req.body.name;
    const username = req.body.username;
    const password = req.body.password;


    const existUser = await User.findOne({email: username})
    if(existUser){
    return res.status(400).send("User Already Exist");
}

    const user = new User({
        name : name,
        email : username,
        password : password
    })

    await user.save();

    res.json({
        msg: "User Created !" 
    })
})

app.listen(4000, () => console.log("Server running on port 4000"));