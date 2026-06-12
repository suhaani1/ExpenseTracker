import { useEffect, useState } from "react";
import API from "../api/axios";

import TransactionForm from "../components/TransactionForm";
import TransactionTable from "../components/TransactionTable";
import ExpensePieChart from "../components/ExpensePieChart";
import ExpenseBarChart from "../components/ExpenseBarChart";
import ExpenseLineChart from "../components/ExpenseLineChart";
import BudgetTracker from "../components/BudgetTracker";
import AIInsights from "../components/AIInsights";
import ExportPDF from "../components/ExportPDF";
import ExportExcel from "../components/ExportExcel";
import ThemeToggle from "../components/ThemeToggle";

const Dashboard = () => {
  const [stats, setStats] = useState({});
  const [transactions, setTransactions] = useState([]);

  const loadData = async () => {
    try {
      const { data } = await API.get("/transactions/dashboard");

      setStats(data);
    } catch (error) {
      console.error("Dashboard Error:", error);
    }
  };

  const fetchTransactions = async () => {
    try {
      const { data } = await API.get("/transactions");

      setTransactions(data);
    } catch (error) {
      console.error("Transaction Error:", error);
    }
  };

  const refreshData = () => {
    loadData();
    fetchTransactions();
  };

  useEffect(() => {
    refreshData();
  }, []);

  return (
<div className="min-h-screen bg-slate-100 dark:bg-slate-900 dark:text-white p-6">      {/* Header */}
<div className="flex justify-between items-center mb-6">
  <h1 className="text-4xl font-bold">
    SmartExpense AI
  </h1>

  <ThemeToggle />
</div>
      {/* Summary Cards */}
      <div className='grid md:grid-cols-3 gap-4 mb-6'>
        <div className='bg-green-500 text-white p-5 rounded-xl shadow'>
          <h2 className='text-lg font-medium'>Income</h2>

          <p className='text-3xl font-bold'>₹{stats.income || 0}</p>
        </div>

        <div className='bg-red-500 text-white p-5 rounded-xl shadow'>
          <h2 className='text-lg font-medium'>Expense</h2>

          <p className='text-3xl font-bold'>₹{stats.expense || 0}</p>
        </div>

        <div className='bg-blue-500 text-white p-5 rounded-xl shadow'>
          <h2 className='text-lg font-medium'>Balance</h2>

          <p className='text-3xl font-bold'>₹{stats.balance || 0}</p>
        </div>
      </div>

      {/* Form + Table */}
      <div className='grid lg:grid-cols-2 gap-6 mb-6'>
        <TransactionForm onSuccess={refreshData} />

        <TransactionTable refreshData={refreshData} />
      </div>
      <div className='flex gap-4 mb-6'>
        <ExportPDF transactions={transactions} />

        <ExportExcel transactions={transactions} />
      </div>
      {/* Analytics Section */}
      <div className='grid lg:grid-cols-2 gap-6'>
        <div className='bg-white dark:bg-gray-800 rounded-xl shadow p-5'>
          <ExpensePieChart transactions={transactions} />
        </div>

        <div className='bg-white dark:bg-gray-800 rounded-xl shadow p-5'>
          <ExpenseBarChart transactions={transactions} />
        </div>
        <div className='mt-6 bg-white dark:bg-gray-800 rounded-xl shadow p-5'>
          <ExpenseLineChart transactions={transactions} />
        </div>
        <div className='mt-6  bg-white dark:bg-gray-800 rounded-xl shadow p-5'>
          <BudgetTracker transactions={transactions} />
        </div>
        <div className='mt-6 bg-white dark:bg-gray-800 rounded-xl shadow p-5'>
          <AIInsights transactions={transactions} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
