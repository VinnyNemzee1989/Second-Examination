// user.js
const mongoose= require("mongoose");
const userSchema= new mongoose.schema({
    name: {
        type: String, required: true
    },
    email:{
        type: String, required: true, unique: true
    },
    password:{
        type: String, required: true
    },
    isAdmin:{
        type: Boolean, default: false
    },
    hobbies:{
        type: [string], default: []
    },
    
},
{timestamps: true}
);

module.exports= UserModel;

// userController.js
const user= require("../models/user");
const bcrypt= require("bcryptjs");
const jwt= require("jsonwebtoken");

//Create a user
const userModel= require("../models/user.model");

const createuser= async(req, res)=>{
    const payload= req.body
    const newUser= new userModel(payload);
    const savedUser= await newUser.save();
    return res.json(savedUser);
};
//Get all users
const getAllUsers= async(req, res)=>{
    const allUsers= await userModel.find();
    return res.json(allUsers);
};
//Update user
const updateUser= async(req, res)=>{
    const {id,...others}= req.body
    const updateUser= await userModel.findByIdAndUpdate(id{...others},
        {new: true})
        return res.json(updateUser);
};
// delete user
const deleteUser= async(req, res)=>{
    const {id}= req.query;
    const deleteUser= await userModel.findByIdAndDelete(id);
    return res.json(deleteUser);
};
// log in user
const logInUser= async(req, res)=>{
    const {email, password}= req.body
    return res.json(logInUser);
};
module.exports= {getUser, createUser, updateUser, logInUser, deleteUser};

//Routes.js
const express= require("express");
const router= express.Router();

const{getUser, createUser, updateuser, deleteuser, loginuser }= require("../controllers/user.controller");

const route= express.Router();
route.get("/", getUser);
route.post("/", createUser);
route.put("/", updateUser);
route.post("/user-login", logInUser);

module.exports= route;

// server.js
const express= require("express");
const dotenv= require("dotenv");
const connectDB= require("./config/db");

dotenv.config();
connectDB();

const app= express();
// middleware
app.use(express.json());
//routes
app.use("/api/users", require("./routes/userRoutes"));

const PORT= process.env.PORT||5000;
app.listen(PORT, ()=> console.log("server running on port ${PORT}"));

PORT=5000;
MONGO_URL=mongodb//localhost:27017/expressApp;
jWT_SECRET=supersecretkey1001987666889989


