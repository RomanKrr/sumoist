import { Dish } from "../models/dish.model.js";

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
            // userId: "000000000000000000000001",
            userId: req.user._id, //attached (add) user to the rew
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