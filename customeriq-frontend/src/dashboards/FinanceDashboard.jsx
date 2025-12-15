import { useEffect, useState, useMemo } from "react";
import api from "../api/axios";
import KPI from "../components/KPI";
import SpendBarChart from "../charts/SpendBarChart";
import TrendLineChart from "../charts/TrendLineChart";

export default function FinanceDashboard() {
  const [data, setData] = useState(null);
  const [view, setView] = useState("monthly");

  useEffect(() => {
    api.get("dashboard/finance/")
      .then(res => setData(res.data))
      .catch(console.error);
  }, []);

  /* ---------- SAFE DATA ---------- */
  const kpis = data?.kpis || {};
  const charts = data?.charts || {};

  /* ---------- VIEW CONFIG ---------- */
  const chartConfig = useMemo(() => {
    if (view === "monthly") {
      return {
        title: "Monthly Expenses",
        type: "bar",
        data: charts.monthly_spend || []
      };
    }

    if (view === "weekly") {
      return {
        title: "Weekly Expense Trend",
        type: "line",
        data: charts.weekly_usage || []
      };
    }

    return {
      title: "Yearly Financial Growth",
      type: "line",
      data: charts.yearly_growth || []
    };
  }, [view, charts]);

  if (!data) return <p className="loading">Loading...</p>;

  return (
    <div className="finance-dashboard">
      <h1>Finance Dashboard</h1>

      {/* KPI SECTION */}
      <div className="kpi-row">
        <KPI label="Invoices" value={kpis.invoices || 0} />
        <KPI label="Tax Paid" value={`₹${kpis.tax_paid || 0}`} />
        <KPI label="Total Revenue" value={`₹${kpis.total_revenue || 0}`} />
        <KPI label="Net Profit" value={`₹${kpis.net_profit || 0}`} />
        <KPI label="Expense Ratio (%)" value={kpis.expense_ratio || 0} />
        <KPI label="Customer Growth (%)" value={kpis.customer_growth || 0} />
      </div>

      {/* VIEW SELECTOR */}
      <select
        value={view}
        onChange={(e) => setView(e.target.value)}
      >
        <option value="monthly">Monthly (Bar)</option>
        <option value="weekly">Weekly (Line)</option>
        <option value="yearly">Yearly (Line)</option>
      </select>

      {/* CHART TITLE */}
      <h3>{chartConfig.title}</h3>

      {/* CHART */}
      <div className="chart-container">
        {chartConfig.type === "bar" ? (
          <SpendBarChart data={chartConfig.data} />
        ) : (
          <TrendLineChart data={chartConfig.data} />
        )}
      </div>
    </div>
  );
}
