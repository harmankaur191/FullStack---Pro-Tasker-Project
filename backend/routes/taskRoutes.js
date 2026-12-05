import 'dotenv/config';
import express from 'express';
import Project from '../../models/Project.js';
import authentication from '../../middleware/auth.js'
import Task from '../../models/Task.js';
import mongoose from 'mongoose';
const router = express.Router();
const secret = process.env.JWT_SECRET;


router.use(authentication);

router.post('/projects/:projectId/tasks', async (req, res) => {

    try {

        const user = req.user.data._id;
        if (!user) {
            return res.status(401).json({ message: 'Unauthorized' });
        }

        const projectId = req.params.projectId;
        if (!mongoose.Types.ObjectId.isValid(projectId)) {
            return res.status(400).json({ message: 'Invalid project Id' });
        }

        const project = await Project.findById({ _id: projectId });
        if (!project) {
            return res.status(404).json({ message: 'No project found with ', projectId });

        }

        if (project?.user.toString() !== user.toString()) {
            return res.status(403).json({ message: 'Unauthorized access: Project cannot be accessed' })
        }
        const newTask = await Task.create({
            user: user,
            project: projectId,
            title: req.body.title.trim(),
            description: req.body.description.trim(),
            status: req.body.status

        });
        return res.status(201).json(newTask);
    } catch (e) {
        return res.status(500).json({ message: 'Server error', error: e.message });
    }
});


router.get('/projects/:projectId/tasks', async (req, res) => {

    try {
        const user = req.user.data._id;
        if (!user) {
            return res.status(401).json({ message: 'Unauthorized' });
        }
        const projectId = req.params.projectId;
        if (!mongoose.Types.ObjectId.isValid(projectId)) {
            return res.status(400).json({ message: 'Invalid project Id' });
        }

        const project = await Project.findById({ _id: projectId });
        if (!project) {
            return res.status(404).json({ message: 'No project found with ', projectId });

        }
        if (project?.user.toString() !== user.toString()) {
            return res.status(403).json({ message: 'Unautorized access: Task under this project cannot be viewed' })
        }

        const task = await Task.find({ project: projectId })
        if (!task) {
            res.status(404).json({ message: "No task found with preoject Id ", projectId });
        }

        res.status(200).json(task);

    } catch (e) {
        return res.status(500).json({ message: 'Server error', error: e.message });
    }
});


router.put('/tasks/:taskId', async (req, res) => {

    try {
        const taskId = req.params.taskId;

        if (!mongoose.Types.ObjectId.isValid(taskId)) {
            return res.status(400).json({ message: 'Invalid task Id' });
        }

        const task = await Task.findOne({ _id: taskId });

        if (!task) {
            return res.status(404).json({ message: "Task not found!" });
        }
        const projectId = task.project;

        const project = await Project.findOne({ _id: projectId });
        if (!project) {
            return res.status(404).json({ message: "Project not found!" })
        }

        if (project.user.toString() !== req.user.data._id) {
            return res.status(403).json({ message: 'Unautorized access: Cannot access the project/task' });
        }
        if (req.body.title !== undefined) {
            task.title = req.body.title
        }
        if (req.body.description !== undefined) {
            task.description = req.body.description;
        }
        if (req.body.status !== undefined) {
            task.status = req.body.status;
        }

        const updatedTask = await task.save();
        return res.status(200).json({ updatedTask });

    } catch (e) {
        return res.status(500).json({ message: 'Server error', error: e.message });
    }
});


router.delete('/tasks/:taskId', async (req, res) => {
    try{
        const taskId = req.params.taskId;
    if (!mongoose.Types.ObjectId.isValid(taskId)) {
        return res.status(400).json({ message: 'Invalid task Id' });
    }
    const task = await Task.findOne({ _id: taskId });

    if (!task) {
        return res.status(404).json({ message: "Task not found!" });
    }
    const projectId = task.project;

    const project = await Project.findOne({ _id: projectId });
    if (!project) {
        return res.status(404).json({ message: "Project not found!" })
    }

    if (project.user.toString() !== req.user.data._id) {
        return res.status(403).json({ message: 'Unautorized access: Cannot access the project/task' });
    }

    const deletedTask = await Task.findOneAndDelete({_id:taskId})
    if(!deletedTask){
        res.status(404).json({message:"Task not found!"})
    }

    res.status(200).json(deletedTask);



    }catch(e){
        return res.status(500).json({ message: 'Server error', error: e.message });
    }
});



export default router;