import { useState } from "react";
import API from "../api/axios";

const TransactionForm = ({ onSuccess }) => {
  const [form, setForm] = useState({
    type: "expense",
    amount: "",
    category: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!form.amount) {
      alert("Please enter amount");
      return;
    }

    if (!form.category) {
      alert("Please select category");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        ...form,
        amount: Number(form.amount),
      };

      await API.post("/transactions", payload);

      setForm({
        type: "expense",
        amount: "",
        category: "",
        description: "",
      });

      if (onSuccess) {
        onSuccess();
      }

      alert("Transaction Added Successfully");
    } catch (error) {
      console.error(error);

      alert(
        error?.response?.data?.message ||
          "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-semibold mb-4">
        Add Transaction
      </h2>

      <form onSubmit={submitHandler}>
        <select
          value={form.type}
          onChange={(e) =>
            setForm({
              ...form,
              type: e.target.value,
            })
          }
          className="w-full border rounded p-3 mb-3"
        >
          <option value="expense">
            Expense
          </option>

          <option value="income">
            Income
          </option>
        </select>

        <input
          type="number"
          placeholder="Amount"
          value={form.amount}
          onChange={(e) =>
            setForm({
              ...form,
              amount: e.target.value,
            })
          }
          className="w-full border rounded p-3 mb-3"
        />

        <select
          value={form.category}
          onChange={(e) =>
            setForm({
              ...form,
              category: e.target.value,
            })
          }
          className="w-full border rounded p-3 mb-3"
        >
          <option value="">
            Select Category
          </option>

          <option value="Food">
            Food
          </option>

          <option value="Travel">
            Travel
          </option>

          <option value="Shopping">
            Shopping
          </option>

          <option value="Bills">
            Bills
          </option>

          <option value="Entertainment">
            Entertainment
          </option>

          <option value="Health">
            Health
          </option>

          <option value="Education">
            Education
          </option>

          <option value="Salary">
            Salary
          </option>

          <option value="Freelance">
            Freelance
          </option>

          <option value="Investment">
            Investment
          </option>
        </select>

        <input
          type="text"
          placeholder="Description"
          value={form.description}
          onChange={(e) =>
            setForm({
              ...form,
              description: e.target.value,
            })
          }
          className="w-full border rounded p-3 mb-4"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700"
        >
          {loading
            ? "Saving..."
            : "Add Transaction"}
        </button>
      </form>
    </div>
  );
};

export default TransactionForm;