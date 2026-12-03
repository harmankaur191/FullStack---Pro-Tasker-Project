import mongoose from "mongoose";
import { Schema } from "mongoose";
import { model } from "mongoose";
import bcrypt from 'bcrypt';

const userSchema = new Schema({
    name:{
        type:String,
        required:true
    },
    username:{
        type:String,
        required:true,
        unique:true,
        minlength:6
    },
    email:{
        type:String,
        required:true,
        unique:true,
        match:[/.+@.+\..+/, "Must match an email address!"]
    },
    password:{
        type:String,
        required:true,
        minlength:8,
    }
});


userSchema.pre("save", async function(next){
    if(this.isNew || this.isModified("password")){
        const saltRounds = 10;
        this.password = await bcrypt.hash(this.password, saltRounds);
    
    }
});