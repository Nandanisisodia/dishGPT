import express from "express";
import {
  getShoppingList,
  addShoppingItems,
  updateShoppingItem,
  deleteShoppingItem,
} from "../controllers/shoppingListController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.use(protect);
router.get("/", getShoppingList);
router.post("/", addShoppingItems);
router.patch("/:id", updateShoppingItem);
router.delete("/:id", deleteShoppingItem);

export default router;
