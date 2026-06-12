import { useState } from "react";
import API from "../api/axios";

const BudgetForm = () => {
  const [budget, setBudget] =
    useState({
      category: "",
      limit: "",
      month: "",
    });

  const submitHandler = async (
    e
  ) => {
    e.preventDefault();

    await API.post(
      "/budgets",
      budget
    );

    alert("Budget Created");
  };

  return (
    <form
      onSubmit={submitHandler}
      className="bg-white p-5 rounded-xl shadow"
    >
      <h2>Set Budget</h2>

      <input
        placeholder="Category"
        onChange={(e) =>
          setBudget({
            ...budget,
            category:
              e.target.value,
          })
        }
      />

      <input
        type="number"
        placeholder="Limit"
        onChange={(e) =>
          setBudget({
            ...budget,
            limit:
              e.target.value,
          })
        }
      />

      <input
        placeholder="2026-06"
        onChange={(e) =>
          setBudget({
            ...budget,
            month:
              e.target.value,
          })
        }
      />

      <button>
        Save Budget
      </button>
    </form>
  );
};

export default BudgetForm;