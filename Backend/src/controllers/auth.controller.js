import userModel from "../models/auth.model.js";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import redis from "../config/cache.js"

export async function registerController (req,res) {
   const {fullname, email,password } = req.body

    const isUserExists = await userModel.findOne({email})

    if(isUserExists){
        return res.status(409).json({message: "User already exists"})
    }

    const user = await userModel.create({
        fullname,
        email, 
        password:crypto.createHash('sha256').update(password).digest('hex')
    })

    const token = jwt.sign({
        id: user._id,
        name: user.fullname,
        email:user.email
    },process.env.JWT_SECRET,{expiresIn: "7d"})

    res.cookie("token",token)

    res.status(201).json({message: "user registered",user}
    )
}

export async function getMeController (req,res){
    const token = req.cookies.token

    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const user = await userModel.findById(decoded.id)

    res.json({        
      name: user.fullname,
      email: user.email,
      user
    })
}

export async function loginController(req, res) {
    const {email, password} = req.body;

    const user = await userModel.findOne({email})

    if(!user){
        return res.status(404).json({message: "User not exixts"})
    }

    const hash = crypto.createHash('sha256').update(password).digest('hex')

    if(hash !== user.password){
        return res.status(401).json({message:"password invalid"})
    }

    const token = jwt.sign({
        id: user._id,
        name: user.fullname,
        email:user.email
    }, process.env.JWT_SECRET, {expiresIn:"7d"})

    res.cookie('token', token,  {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000
    })

    res.status(200).json({
        success: true,
        message: 'User loggedIn',
        user:{
            name: user.fullname,
            email: user.email
        }
    })
}



export async function logoutController(req, res) {
    try {
        const token = req.cookies.token;

        if (token) {
            await redis.set(token, "blacklisted", {
                EX: 60 * 60
            });
        }

        res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict", 
            path: "/", 
        });

        return res.status(200).json({
            success: true,
            message: "Logout Successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}
