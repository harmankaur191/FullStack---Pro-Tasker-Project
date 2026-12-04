import { configDotenv } from "dotenv";
import express from 'express';
import User from "../models/User.js";
import Project from "../models/Project.js";
import authentication from "../middleware/auth.js";
import mongoose from "mongoose";

const router = express.Router();
router.use(authentication);
router.post('/projects',async(req, res)=>{
    try{
        const userId = req.user.data._id;
        if(!userId){
            return res.status(401).json({message:"Login required"});
        }

        const newProject = await Project.create({
            user:userId,
            title:req.body.title,
            description:req.body.description
        });
        return res.status(201).json(newProject);

    }
    catch(e){
        res.status(500).json(e.message);
    }

});


router.get('/projects',async(req, res)=>{
    try{
        const userId = req.user.data._id;
        if(!userId){
            return res.status(401).json({message:"Login required"});
        }

        const projects = (await Project.find({user:userId},'-user')).toSorted({creatAt:-1});

        if(!projects){
            return res.status(404).json({message:"No projects found!"});
    
        }
        return res.status(200).json({projects})

    }catch(e){
        return res.status(500).json(e.message);
    }


});



router.get('/projects/:id', async(req, res)=>{
    try{
        const userId = req.user.data._id;
        if(!userId){
            return res.status(401).json({message:"Login required"});
        }

        const projectId = req.params.id;
        if(!mongoose.Types.ObjectId.isValid(projectId)){
            return res.status(400).json({message:'Invalid project Id'});
        }

        const project = await Project.findOne({_id:projectId}).sort({createdAt:-1});
        if(!project){
            return res.status(404).json({message: 'Project not found!'});

        }

        if(String(userId)!== String(project.user)){
            return res.status(403).json({message:"Not authorized to view this project"});
        }
        const modifiedProject = project.toObject();
        delete modifiedProject.user;
        return res.json(modifiedProject);
        
    }catch(e){
        res.status(500).json(e);
    }
});

export default router;