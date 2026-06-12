import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";

import {
  createBudget,
  getBudgets,
} from "../controllers/budgetController.js";

const router = express.Router();

router.post(
  "/",
  authMiddleware,
  createBudget
);

router.get(
  "/",
  authMiddleware,
  getBudgets
);

export default router;