import mongoose from "mongoose";
import { model } from "mongoose";
import { Schema } from "mongoose";
import User from "./User.js";



const projectSchema = new Schema({
    user:{
        type:Schema.Types.ObjectId,
        ref:User,
        required:true
    },
    title:{
        type:String,
        required: true,
        unique:true
    },
    description:{
        type: String,
        required:true
    },
    createdAt:{
        type: Date,
    default: Date.now,
    },
    collaborators:[{
        type:Schema.Types.ObjectId,
        ref: User,
    }],
});

const Project = model('Project', projectSchema);
export default Project;