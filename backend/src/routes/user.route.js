import { Router } from "express";
import { createDish, getAllDishes, getDishesByDate, updateDish, analyzeImageController } from "../controllers/user.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";

const router = Router();

router.post("/dishes", createDish); //запуск метода , через який ми зможемо створювати страви
router.get("/dishes", getAllDishes);
router.get("/dishes/by-date", getDishesByDate);
router.put("/dishes/:id", updateDish);

router.post("/analyze", analyzeImageController);

export default router;