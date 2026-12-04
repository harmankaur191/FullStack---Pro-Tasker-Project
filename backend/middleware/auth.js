import 'dotenv/config';
import jwt from 'jsonwebtoken';

export default async function authentication(req, res, next){
    const authHeader = req.headers.authorization;
    if(!authHeader || !authHeader.startsWith('Bearer ')){
        return res.status(401).json({message: "Missing or invalid authorization header"});
    }

    const token = authHeader.slice(7).trim();
    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        return next();
    }catch(e){
        return res.status(401).json(e.message);

    }

}