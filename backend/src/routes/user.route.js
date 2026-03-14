import { Router } from "express";
import { createDish, getAllDishes, updateDish } from "../controllers/user.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";

const router = Router();

router.post("/dishes", protectRoute, createDish); //запуск метода , через який ми зможемо створювати страви
router.get("/dishes", protectRoute, getAllDishes);
router.get("/dishes/:id", protectRoute, updateDish);

export default router;