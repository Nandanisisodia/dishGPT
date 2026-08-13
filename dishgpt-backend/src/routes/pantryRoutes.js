import express from "express";
import { getPantry, setPantry } from "../controllers/pantryController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.use(protect);
router.get("/", getPantry);
router.post("/", setPantry);

export default router;
