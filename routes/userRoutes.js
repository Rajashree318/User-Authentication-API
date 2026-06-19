const express = require('express');
require('dotenv').config();
const routes = express.Router();
const user = require('./../modelSchema/userSchema');
const {jwtMiddileWare,generateToken} = require('./../jwt')
const bodyParser=require('body-parser');
routes.use(bodyParser.json());

//post method with authentication by jwt token
routes.post('/user/signUp', async(req,res)=>{
    const data = req.body;
    try{
        const newPerson = new user(data);
        const saveData = await newPerson.save();
        const payload ={
            id: saveData._id,
            userName:saveData.userName,
            password:saveData.password
        }
        const token = generateToken(payload)
        res.status(200).json({message:'Data saved successfully',saveData,token})
        console.log(saveData)

    }catch(err){
        res.status(500).json({message:'Internal server error', error: err.message})
    }
})
//get method
routes.get('/user',jwtMiddileWare, async (req,res)=>{
    try{
        console.log('Get request received based on username and password',req.user)
        const data = await user.find()
        res.status(200).json(data)
    }
    catch(err){
        res.status(500).json({message:'Internal server Error'})
    }
})

//Login router for authentication by jwt token
routes.post('/user/login',async (req,res)=>{
    try{
        const {userName,password} = req.body;
        const foundUser = await user.findOne({userName})
        if(!foundUser || !(await foundUser.comparePassword(password))){
            return res.status(401).json({message:'Invalid username and password'})
        }
        const payload={
            password :foundUser.password,
            userName:foundUser.userName
        }
        const token = generateToken(payload);
        return res.status(200).json(token);

    }catch(err){
        res.status(500).json({message:'Internal server error',err})
    }
})
//update method
routes.put('/user/:id', async(req,res)=>{
    try{
        const userId = req.params.id;
        const data = req.body;
        const updateData = await user.findByIdAndUpdate(userId,data,{
            new:true,
            runValidators:true
        })
        res.status(200).json({message:'Data update successfully',updateData})

    }catch(err){
        res.status(500).json({message:'Internal server error'})
    }
})

//delete Method
routes.delete('/user/:id',async(req,res)=>{
    try{
        const userId = req.params.id;
        const deleteData = await user.findByIdAndDelete(userId);
        res.status(200).json({message:'Data deleted successfully',deleteData})

    }catch(err){
        res.status(500).json({message:'Internal Server Error'})
    }
})

module.exports = routes