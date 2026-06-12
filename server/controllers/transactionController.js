import Transaction from "../models/Transaction.js";
import mongoose from "mongoose";


export const addTransaction = async (req, res) => {
  try {
    console.log("USER:", req.user);
    console.log("BODY:", req.body);

    const {
      type,
      amount,
      category,
      description,
      date,
    } = req.body;

    const transaction =
      await Transaction.create({
        userId: req.user.id,
        type,
        amount,
        category,
        description,
        date,
      });

    res.status(201).json(transaction);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getTransactions =
  async (req, res) => {
    try {
      const transactions =
        await Transaction.find({
          userId: req.user.id,
        }).sort({ date: -1 });

      res.status(200).json(
        transactions
      );
    } catch (error) {
      res.status(500).json(error);
    }
  };

export const deleteTransaction =
  async (req, res) => {
    try {
      await Transaction.findByIdAndDelete(
        req.params.id
      );

      res.status(200).json({
        message:
          "Transaction Deleted",
      });
    } catch (error) {
      res.status(500).json(error);
    }
  };

export const updateTransaction =
  async (req, res) => {
    try {
      const updated =
        await Transaction.findByIdAndUpdate(
          req.params.id,
          req.body,
          {
            new: true,
          }
        );

      res.status(200).json(updated);
    } catch (error) {
      res.status(500).json(error);
    }
  };


  export const getDashboardData =
  async (req, res) => {
    try {
      const transactions =
        await Transaction.find({
          userId: req.user.id,
        });

      const income =
        transactions
          .filter(
            (t) => t.type === "income"
          )
          .reduce(
            (acc, t) =>
              acc + t.amount,
            0
          );

      const expense =
        transactions
          .filter(
            (t) =>
              t.type === "expense"
          )
          .reduce(
            (acc, t) =>
              acc + t.amount,
            0
          );

      res.json({
        income,
        expense,
        balance:
          income - expense,
        totalTransactions:
          transactions.length,
      });
    } catch (error) {
      res.status(500).json(error);
    }
  };


  export const getCategoryStats =
  async (req, res) => {
    const stats =
      await Transaction.aggregate([
        {
          $match: {
            userId:
              new mongoose.Types.ObjectId(
                req.user.id
              ),
            type: "expense",
          },
        },

        {
          $group: {
            _id: "$category",
            total: {
              $sum: "$amount",
            },
          },
        },
      ]);

    res.json(stats);
  };