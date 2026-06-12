import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const ExpenseLineChart = ({
  transactions,
}) => {
  const monthlyData = {};

  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      const month = new Date(
        t.date
      ).toLocaleString("default", {
        month: "short",
      });

      monthlyData[month] =
        (monthlyData[month] || 0) +
        Number(t.amount);
    });

  const data = Object.entries(
    monthlyData
  ).map(([month, amount]) => ({
    month,
    amount,
  }));

  if (!data.length) {
    return (
      <p>
        No expense trend data
      </p>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">
        Monthly Expense Trend
      </h2>

      <div className="h-[350px]">
        <ResponsiveContainer
          width="100%"
          height={350}
        >
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis
              dataKey="month"
            />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="amount"
              stroke="#3b82f6"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ExpenseLineChart;