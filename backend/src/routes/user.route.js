import { Router } from "express";
import { createDish, getAllDishes, getDishesByDate, updateDish, analyzeImageController, deleteDish } from "../controllers/user.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";

const router = Router();

router.get("/test", (req, res) => {
  res.json({ message: "USER ROUTE WORKS" });
});

router.post("/dishes", createDish); 
router.get("/dishes", getAllDishes);
router.get("/dishes/by-date", getDishesByDate);
router.put("/dishes/:id", updateDish);
router.delete("/dishes/:id", deleteDish);

router.post("/analyze", analyzeImageController);


export default router;