import 'dotenv/config';
import express from 'express';
import User from '../models/User.js'
import jwt from 'jsonwebtoken';
const router = express.Router();
const secret = process.env.JWT_SECRET;
const expiration = '2h';



router.post('/users/register', async (req, res) => {
    try {
        const newUser = await User.create(req.body);
        if (!newUser) {
            return res.status(400).json({ message: "enter valid username or email" });
        }
        const userResponse = newUser.toObject();
        delete userResponse.password;
        return res.status(201).json(userResponse);
    } catch (e) {
        if (e.code === 11000) {
           return res.status(400).json({ message: "username or email already in use" });
        }
        if (e.name === 'ValidationError') {
            return res.status(400).json({ message: e.message });
        }
       return res.status(500).json({ message: e.message });
    }
});

router.post('/users/login', async (req, res) => {
    try {
        if (!req.body.email || !req.body.password) {
            return res.status(401).json({ message: "email or password required" });
        }

        const user = await User.findOne({ email: req.body.email });
        if (!user) {
            return res.status(400).json({ message: "Incorrect email or password" });
        }
        const correctPassword = await user.isCorrectPassword(req.body.password);
        if (!correctPassword) {
            return res.status(400).json({ message: "Incorrect email or password" });
        }

        const payload = {
            _id: user._id,
            username: user.username,
            email: user.email
        };

        const token = jwt.sign({ data: payload }, process.env.JWT_SECRET, { expiresIn: expiration });
        return res.json({ token, user: payload });
    } catch (e) {
        return res.status(400).json(e.message);
    }
});


export default router;
