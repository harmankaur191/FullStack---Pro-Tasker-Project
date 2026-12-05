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

router.put('/projects/:id', async(req, res)=>{
    try{

         const user = req.user?.data?._id;
      

         if(!user){
            return res.status(401).json({message: 'not authorized!'})
        }
        const projectId = req.params.id;
        if(!mongoose.Types.ObjectId.isValid(projectId)){
            return res.status(400).json({message: 'Invalid project ID'})
        }
        const project = await Project.findById(projectId);

        if(!project){
            return res.status(404).json({message: 'project not found'});
        }
        if(project.user.toString() !== user.toString()){
            return res.status(403).json({message: 'User is not authorized to update this project'})
        }
        if(!req.body.name && !req.body.description){
            return res.status(400).json({message: 'Either name or description of project required'})
        }
        if(req.body.name !== undefined){
            project.name = req.body.name;

        }
        if(req.body.description !== undefined){
            project.description = req.body.description;

        }

        project.user = user
        const updatedProject = await project.save();
        const modifiedProject = project.toObject();
       delete modifiedProject.user;
        return res.json(modifiedProject);
  
    }catch(e){
        return res.status(500).json(e.message);
    }

});

router.delete('/projects/:id', async(req, res)=>{
    try{
        const projectId = req.params.id;
        if(!mongoose.Types.ObjectId.isValid(projectId)){
            return res.status(400).json({message: 'Invalid project ID'})
        }
         const project = await Project.findById(projectId);
         
        if(!project){
            return res.status(404).json({message: 'project not found'});
        }
        if(project.user.toString() !== req.user.data._id.toString()){
            return res.status(403).json({message: 'User is not authorized to delete this note'})
        }
       

        const deletedProject = await project.deleteOne();
        return res.json(deletedProject);

    }catch(e){
        return res.status(500).json(e.message);

    }
});



export default router;