import { requireAuth } from "@clerk/express";
import { User } from "../models/user.model.js";
import { ENV } from "../config/env.js";

export const protectRoute = [
    requireAuth(),
    async (req, res, next) => {
        try {
            const clerkId = req.auth().userId
            if (!clerkId) return res.status(401).json({ message: "Invalid token (Unauthorized)" })

            const user = await User.findOne({ clerkId })
            if (!user) return res.status(404).json({ message: "User not found!)" })

            req.user = user //attached (add) user to the rew

            next();
        } catch (error) {
            console.error("Error in protect route middleWare", error)
            res.status(500).json({message: "Internal error"})
        }
    }
]