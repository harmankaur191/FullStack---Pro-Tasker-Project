import 'dotenv/config';
import express from 'express';
import User from '../models/User.js'

const router = express.Router();

router.post('/users/register', async(req, res)=>{
    try{
        const newUser = await User.create(req.body);
        if(!newUser){
            return res.status(400).json({message: "enter valid username or email"});
        }
        const userResponse =  newUser.toObject();
        delete userResponse.password;
        res.status(201).json(userResponse);
    }catch(e){
        if(e.code === 11000){
            res.status(400).json({message: "username or email already in use"});
        }
        if(e.name === 'ValidationError'){
            return res.status(400).json({message: e.message});
        }
        res.status(500).json({message:e.message});
    }
});


export default router;
