import mongoose from "mongoose";

const dishSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    grams: {
      type: Number,
      required: true,
    },

    calories: {
      type: Number,
      required: true,
    },

    protein: {
      type: Number,
      required: true,
    },

    fat: {
      type: Number,
      required: true,
    },

    carbs: {
      type: Number,
      required: true,
    },

    notes: {
      type: String,
      trim: true,
      default: "",
    },
    createdAt: {
      type: Date,
      default: Date.now,
    }
  },
  { timestamps: true }
);

export const Dish = mongoose.model("Dish", dishSchema);