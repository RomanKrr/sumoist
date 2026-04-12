// import { clerkClient } from "@clerk/express";
// import mongoose from "mongoose";

// const userSchema = new mongoose.Schema({
//     email: {
//         type: String,
//         required: true,
//         unique: true
//     },

//     name: {
//         type: String,
//         required: true,
//     },

//     imageUrl: {
//         type: String,
//         default: "",
//     },

//     clerkId: {
//         type: String,
//         unique: true,
//         required: true,
//     },

//     // ❗ НЕ required (бо Clerk їх не дає)
//     weight: {
//         type: Number,
//         default: null,
//     },

//     height: {
//         type: Number,
//         default: null,
//     },

//     dateOfBirth: {
//         type: Date,
//         default: null,
//     },

//     gender: {
//         type: String,
//         enum: ["male", "female"],
//         default: null,
//     },

//     goal: {
//         type: String,
//         enum: ["lose", "maintain", "gain"],
//         default: null,
//     },

//     targetWeight: {
//         type: Number,
//         default: null,
//     },

//     activityLevel: {
//         type: String,
//         enum: [
//             "sedentary",
//             "light",
//             "moderate",
//             "active",
//             "very_active",
//         ],
//         default: null,
//     },

//     // ✅ це ок
//     streak: {
//         type: Number,
//         default: 0,
//     },

//     lastActiveDate: {
//         type: Date,
//         default: null,
//     },

//     // 🔥 можна рахувати пізніше
//     dailyCalories: {
//         type: Number,
//         default: null,
//     },

//     dailyProtein: {
//         type: Number,
//         default: null,
//     },

//     dailyFat: {
//         type: Number,
//         default: null,
//     },

//     dailyCarbs: {
//         type: Number,
//         default: null,
//     },

// }, { timestamps: true });

// export const User = mongoose.model("User", userSchema);



import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    email: { type: String, default: null, unique: true },
    name: { type: String, default: null },
    imageUrl: { type: String, default: null },
    clerkId: { type: String, unique: true },

    weight: { type: Number, default: null },
    height: { type: Number, default: null },
    dateOfBirth: { type: Date, default: null },

    gender: {
      type: String,
      enum: ["male", "female", null],
      default: null,
    },

    goal: {
      type: String,
      enum: ["lose", "maintain", "gain", null],
      default: null,
    },

    targetWeight: { type: Number, default: null },

    activityLevel: {
      type: String,
      enum: [
        "sedentary",
        "light",
        "moderate",
        "active",
        "very_active",
        null,
      ],
      default: null,
    },

    streak: { type: Number, default: 0 },
    lastActiveDate: { type: Date, default: null },

    dailyCalories: { type: Number, default: null },
    dailyProtein: { type: Number, default: null },
    dailyFat: { type: Number, default: null },
    dailyCarbs: { type: Number, default: null },
  },
  { timestamps: true }
);

export const User = mongoose.model("User", userSchema);