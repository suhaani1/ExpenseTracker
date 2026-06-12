import { useEffect, useState } from "react";
import API from "../api/axios";

const BudgetTracker = ({
  transactions,
}) => {
  const [budget, setBudget] =
    useState("");

  const [savedBudget, setSavedBudget] =
    useState(0);

  const totalExpense =
    transactions
      .filter(
        (t) => t.type === "expense"
      )
      .reduce(
        (sum, t) =>
          sum + Number(t.amount),
        0
      );

  const percentage =
    savedBudget > 0
      ? Math.min(
          (totalExpense /
            savedBudget) *
            100,
          100
        )
      : 0;

  const saveBudget = () => {
    localStorage.setItem(
      "monthlyBudget",
      budget
    );

    setSavedBudget(
      Number(budget)
    );

    setBudget("");
  };

  useEffect(() => {
    const stored =
      localStorage.getItem(
        "monthlyBudget"
      );

    if (stored) {
      setSavedBudget(
        Number(stored)
      );
    }
  }, []);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-5">
      <h2 className="text-2xl font-semibold mb-4">
        Budget Tracker
      </h2>

      <div className="flex gap-3 mb-4">
        <input
          type="number"
          placeholder="Enter Monthly Budget"
          value={budget}
          onChange={(e) =>
            setBudget(
              e.target.value
            )
          }
          className="border p-2 rounded w-full"
        />

        <button
          onClick={saveBudget}
          className="bg-blue-500 text-white px-4 rounded"
        >
          Save
        </button>
      </div>

      <div className="space-y-2">
        <p>
          Budget: ₹
          {savedBudget}
        </p>

        <p>
          Expense: ₹
          {totalExpense}
        </p>

        <p>
          Remaining: ₹
          {savedBudget -
            totalExpense}
        </p>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-4 mt-4">
        <div
          className={`h-4 rounded-full ${
            percentage > 80
              ? "bg-red-500"
              : "bg-green-500"
          }`}
          style={{
            width: `${percentage}%`,
          }}
        />
      </div>

      <p className="mt-2">
        {percentage.toFixed(1)}%
        Used
      </p>
    </div>
  );
};

export default BudgetTracker;