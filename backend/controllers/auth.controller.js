import { app } from "../config/firebase.js";
import {getAuth} from 'firebase-admin/auth';
import User from "../models/user.model.js";
import jwt from 'jsonwebtoken';

const cookieOptions = {
  httpOnly: true,
  secure: false,
  sameSite: "strict",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

// Login COntroller
export const login = async (req,res)=>{
    try {
        // Fo se token aayega yaha process hoga authentication k liye using firebase
        const {token:firebaseToken} = req.body;

        if(!firebaseToken){
            return res.status(400).json({
                message:"Token not found"
            });
        }

        const decoded = await getAuth(app).verifyIdToken(firebaseToken);

        // YAha hm user ko Authenticate krwa rahe using User model
        // agar user already register hai to set run hoga aur uska sb data update karega
        // agar user frst time aa raha tb register chalega and $set and $setOnInsert dono chalenge
        const user = await User.findOneAndUpdate(
            {firebaseUid:decoded.uid},
            {
                // Run every time
                $set:{
                    name:decoded.name,
                    email:decoded.email,
                    profilePicture:decoded.picture
                },
                // Run only when user comes 1st time
                $setOnInsert:{
                    firebaseUid:decoded.uid
                }
            },
            {
                upsert:true,    // It will update and insert data
                returnDocument:"after"  // jb uper ka code run ho jaye uska data return kare is liye after likha hai
            }
        );

        // Check JWT_SECRET is present or not
        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is missing.");
        }

        // Generate token using sign method
        const jwtToken = jwt.sign(
            { userId: user._id.toString() },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        // Save token in cookie
        res.cookie("token", jwtToken, cookieOptions);

        return res.status(200).json({
        success: true,
        message: "Login successful.",
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            profilePicture: user.profilePicture,
        },
        });

    } catch (error) {
        console.error("Login error:", error.message);

        return res.status(500).json({
        success: false,
        message: "Login failed.",
        });
    }
}

// Logout Controller
export const logOut = async (req, res) => {
    // CLear the token form cookie
  res.clearCookie("token", {
    httpOnly: true,
    secure: false,
    sameSite: "strict",
    path: "/",
  });

  return res.status(200).json({
    success: true,
    message: "Logout successful.",
  });
};

// verify user
export const me = async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      user: {
        id: req.user._id,
        firebaseUid: req.user.firebaseUid,
        name: req.user.name,
        email: req.user.email,
        profilePicture: req.user.profilePicture,
        credits:req.user.credits
      },
    });
  } catch (error) {
    console.error("Me controller error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch user.",
    });
  }
};
