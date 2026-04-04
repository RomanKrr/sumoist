import { Router } from "express";
import { createDish, getAllDishes, updateDish } from "../controllers/user.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";

const router = Router();

router.post("/dishes", createDish); //запуск метода , через який ми зможемо створювати страви
router.get("/dishes", getAllDishes);
router.put("/dishes/:id", updateDish);

export default router;