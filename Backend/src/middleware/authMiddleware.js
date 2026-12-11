import jwt from "jsonwebtoken";
import redis from "../config/cache.js";

export async function identifyUser(req, res, next){
    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({
            message: "Token not provided, Unauthorized access"
        })
    }

    const isTokenBlacklisted = await redis.get(token)

    if(isTokenBlacklisted){
        return res.status(401).json({
            message: "Invalid token"
        })
    }

    let decoded=null;
    try{
        decoded = jwt.verify(token, process.env.JWT_SECRET)

        req.user = decoded;
        next();
    }catch(err){
        return res.status(401).json({
            message: "User unauthorized"
        })
    }
}

