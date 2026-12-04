import { configDotenv } from "dotenv";
import express from 'express';
import User from "../models/User.js";
import Project from "../models/Project.js";
import authentication from "../middleware/auth.js";

const router = express.Router();
router.use(authentication);
router.post('/projects',(req, res)=>{
    try{
        const userId = req.user.data._id;
        if(!userId){
            res.status(401).json({message:"Login required"})
        }

        const newProject = Project.create({
            user:userId,
            title:req.body.title,
            description:req.body.description
        });
        
        // if(req.body.title){
        //     res.status(400).json({message:" title is required"});
        // }
        // if(req.body.description){
        //      res.status(400).json({message:" description is required"});
        // }

        // const modifiedProject = newProject.toObject();
        // delete modifiedProject.user;
        return res.status(201).json(newProject);

    }
    catch(e){
        res.status(500).json(e.message);
    }

});

export default router;