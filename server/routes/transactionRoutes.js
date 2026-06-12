import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {
  addTransaction,
  getTransactions,
  updateTransaction,
  deleteTransaction,
  getDashboardData,
  getCategoryStats,
} from "../controllers/transactionController.js";

const router = express.Router();

/*
  STATIC ROUTES FIRST
*/

router.get(
  "/dashboard",
  authMiddleware,
  getDashboardData
);

router.get(
  "/categories",
  authMiddleware,
  getCategoryStats
);

/*
  CRUD ROUTES
*/

router.post(
  "/",
  authMiddleware,
  addTransaction
);

router.get(
  "/",
  authMiddleware,
  getTransactions
);

router.put(
  "/:id",
  authMiddleware,
  updateTransaction
);

router.delete(
  "/:id",
  authMiddleware,
  deleteTransaction
);

export default router;