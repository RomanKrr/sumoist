import { Dish } from "../models/dish.model.js";
import { analyzeFoodImage } from "../config/geminiApi.js";
import { User } from "../models/user.model.js";

export async function createDish(req, res) {
    try {

        const { name, grams, calories, protein, fat, carbs, notes } = req.body;

        if (
            name === undefined ||
            grams === undefined ||
            calories === undefined ||
            protein === undefined ||
            fat === undefined ||
            carbs === undefined
        ) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const dish = await Dish.create({
            userId: "000000000000000000000001",
            name,
            grams,
            calories,
            protein,
            fat,
            carbs,
            notes,
        });

        res.status(201).json(dish);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to create a dish" });
    }
}

export async function getAllDishes(req, res) {
    try {
        const dishes = await Dish.find();
        // const dishes = await Dish.find({ userId: req.user._id });
        res.status(200).json(dishes);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to fetch all Dishes" })
    }
}

export async function updateDish(req, res) {
    try {
        const { id } = req.params;
        const { name, grams, calories, protein, fat, carbs } = req.body;

        const dish = await Dish.findById(id);
        if (!dish) {
            return res.status(404).json({ message: "Dish not found" });
        }

        if (name) dish.name = name;
        if (grams) dish.grams = grams;
        if (calories) dish.calories = calories;
        if (protein) dish.protein = protein;
        if (fat) dish.fat = fat;
        if (carbs) dish.carbs = carbs;

        await dish.save();
        res.status(200).json(dish);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to update dishes" })
    }
}

export async function getDishesByDate(req, res) {
    try {
        const { date } = req.query;

        if (!date) {
            return res.status(400).json({ message: "Date is required" });
        }

        const start = new Date(date);
        const end = new Date(date);
        end.setHours(23, 59, 59, 999);

        const dishes = await Dish.find({
            userId: "000000000000000000000001", // або req.user._id
            createdAt: {
                $gte: start,
                $lte: end,
            },
        });

        res.status(200).json(dishes);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to fetch dishes by date" });
    }
}

export async function deleteDish(req, res) {
    try {
        const { id } = req.params;

        const deleted = await Dish.findByIdAndDelete(id);

        if (!deleted) {
            return res.status(404).json({ message: "Dish not found" });
        }

        res.status(200).json({ message: "Dish deleted successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to delete dish" });
    }
}

export const analyzeImageController = async (req, res) => {
    try {
        const { imageUrl } = req.body;

        if (!imageUrl) {
            return res.status(400).json({ message: "No image URL provided" });
        }

        const result = await analyzeFoodImage(imageUrl);

        let parsed;

        try {
            parsed = JSON.parse(result);
        } catch {
            parsed = result;
        }

        res.json(parsed);

    } catch (error) {
        console.log("🔥 GEMINI ERROR FULLll :", error);
        res.status(500).json({
            message: "Error analyzing image",
            error: error.message,
        });
    }
};

export const updateUserProfile = async (req, res) => {
    try {
        const {
            clerkId,
            weight,
            height,
            dateOfBirth,
            goal,
            targetWeight,
            activityLevel,
        } = req.body;

        const updatedUser = await User.findOneAndUpdate(
            { clerkId },
            {
                weight,
                height,
                dateOfBirth,
                goal,
                targetWeight,
                activityLevel,
            },
            { new: true }
        );

        return res.status(200).json(updatedUser);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Failed to update user profile" });
    }
};

export const getCurrentUser = async (req, res) => {
    try {
        const { clerkId } = req.params;

        const user = await User.findOne({ clerkId });

        if (!user) {
            return res.status(200).json({
                exists: false,
                user: null
            });
        }

        return res.status(200).json({
            exists: true,
            user
        });

    } catch (err) {
        return res.status(500).json({
            error: err.message
        });
    }
};