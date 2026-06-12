const AIInsights = ({
  transactions,
}) => {
  const expenses =
    transactions.filter(
      (t) => t.type === "expense"
    );

  const income =
    transactions
      .filter(
        (t) => t.type === "income"
      )
      .reduce(
        (sum, t) =>
          sum + Number(t.amount),
        0
      );

  const totalExpense =
    expenses.reduce(
      (sum, t) =>
        sum + Number(t.amount),
      0
    );

  const categoryTotals = {};

  expenses.forEach((t) => {
    categoryTotals[t.category] =
      (categoryTotals[t.category] || 0) +
      Number(t.amount);
  });

  const topCategory =
    Object.entries(
      categoryTotals
    ).sort(
      (a, b) => b[1] - a[1]
    )[0];

  const savings =
    income - totalExpense;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-5">
      <h2 className="text-2xl font-semibold mb-4">
        AI Financial Insights
      </h2>

      <div className="space-y-3">
        <p>
           Total Income:
          ₹{income}
        </p>

        <p>
           Total Expenses:
          ₹{totalExpense}
        </p>

        <p>
           Highest Spending
          Category:
          {" "}
          {topCategory?.[0] ||
            "N/A"}
        </p>

        <p>
           Amount Spent:
          ₹
          {topCategory?.[1] ||
            0}
        </p>

        <p>
           Estimated
          Savings:
          ₹{savings}
        </p>

        <p>
          {savings > 0
            ? " You are saving money."
            : " Your expenses exceed your income."}
        </p>
      </div>
    </div>
  );
};

export default AIInsights;