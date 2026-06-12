import { useEffect, useState } from "react";
import API from "../api/axios";

const TransactionTable = () => {
  const [transactions, setTransactions] =
    useState([]);

const [search, setSearch] =
  useState("");

const [filterType, setFilterType] =
  useState("all");

  const fetchTransactions =
    async () => {
      const { data } =
        await API.get("/transactions");

      setTransactions(data);
    };

 const deleteTransaction =
  async (id) => {
    try {
      await API.delete(
        `/transactions/${id}`
      );

      fetchTransactions();

      if (refreshData) {
        refreshData();
      }
    } catch (error) {
      console.error(error);
    }
  };

const filteredTransactions =
  transactions.filter((t) => {
    const matchesSearch =
      t.category
        .toLowerCase()
        .includes(
          search.toLowerCase()
        ) ||
      t.description
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        );

    const matchesType =
      filterType === "all"
        ? true
        : t.type === filterType;

    return (
      matchesSearch &&
      matchesType
    );
  });

  useEffect(() => {
    fetchTransactions();
  }, []);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-4">
      <h2 className="text-xl font-semibold mb-4">
        Transactions
      </h2>
<div className="flex gap-4 mb-4">
  <input
    type="text"
    placeholder="Search..."
    className="border p-2 rounded w-full"
    value={search}
    onChange={(e) =>
      setSearch(e.target.value)
    }
  />

  <select
    className="border p-2 rounded"
    value={filterType}
    onChange={(e) =>
      setFilterType(
        e.target.value
      )
    }
  >
    <option value="all">
      All
    </option>

    <option value="income">
      Income
    </option>

    <option value="expense">
      Expense
    </option>
  </select>
</div>
      <table className="w-full">
        <thead>
          <tr className="border-b">
  <th className="text-left py-2">
    Type
  </th>
  <th className="text-left py-2">
    Amount
  </th>
  <th className="text-left py-2">
    Category
  </th>
  <th className="text-left py-2">
    Description
  </th>
  <th className="text-left py-2">
    Action
  </th>
</tr>
        </thead>

        <tbody>
  {filteredTransactions.length > 0 ? (
    filteredTransactions.map((t) => (
      <tr
        key={t._id}
        className="border-b hover:bg-gray-50"
      >
        <td className="py-2">
          <span
            className={`px-2 py-1 rounded text-white text-sm ${
              t.type === "income"
                ? "bg-green-500"
                : "bg-red-500"
            }`}
          >
            {t.type}
          </span>
        </td>

        <td className="py-2 font-medium">
          ₹{t.amount}
        </td>

        <td className="py-2">
          {t.category}
        </td>

        <td className="py-2">
          {t.description}
        </td>

        <td className="py-2">
          <button
            onClick={() =>
              deleteTransaction(t._id)
            }
            className="text-red-500 hover:text-red-700"
          >
            Delete
          </button>
        </td>
      </tr>
    ))
  ) : (
    <tr>
      <td
        colSpan="5"
        className="text-center py-4 text-gray-500"
      >
        No transactions found
      </td>
    </tr>
  )}
</tbody>
      </table>
    </div>
  );
};

export default TransactionTable;