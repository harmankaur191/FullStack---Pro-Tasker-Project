import mongoose from "mongoose";
import { Schema, model } from "mongoose";

import Project from "./Project.js";


const taskSchema = new Schema({
    project:{
        type: Schema.Types.ObjectId,
        ref:Project,
        required:true
    },
    title:{
        type: String,
        required: true,
        unique: true,
        trim:true
    },
    description:{
        type: String,
        required:true,
        trim:true,
        default:''
    },
    status:{
        type:String,
        enum:['To-Do','In-Progress','Done'],
        default:'To-Do',
        required:true

    },
    createdAt: {
    type: Date,
    default: Date.now,
  },
});


const Task = model('Task', taskSchema);

export default Task;