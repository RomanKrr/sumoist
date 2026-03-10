import { clerkClient } from "@clerk/express";
import mongoose from "mongoose";

const userShema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true,
    },
    imageUrl: {
        type: String,
        default: "",
    },
    clerkId: {
        type: Number,
        unique: true,
        required: true,
    },
},
    { timestamps: true }
);


export const User = mongoose.model("User", userShema);