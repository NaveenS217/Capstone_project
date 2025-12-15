import { useEffect, useState, useMemo } from "react";
import api from "../api/axios";
import KPI from "../components/KPI";
import SpendBarChart from "../charts/SpendBarChart";
import TrendLineChart from "../charts/TrendLineChart";

export default function BuyerDashboard() {
  const [data, setData] = useState(null);
  const [view, setView] = useState("monthly");

  useEffect(() => {
    api.get("dashboard/buyer/")
      .then(res => setData(res.data))
      .catch(console.error);
  }, []);

  const kpis = data?.kpis || {};
  const charts = data?.charts || {};

  const chartConfig = useMemo(() => {
    if (view === "monthly") {
      return {
        title: "Monthly Spend",
        type: "bar",
        data: charts.monthly_spend || []
      };
    }

    return {
      title: "Weekly Spend Trend",
      type: "line",
      data: charts.weekly_usage || []
    };
  }, [view, charts]);

  if (!data) return <p>Loading...</p>;

  return (
    <>
      <h1>Buyer Dashboard</h1>

      <div className="kpi-row">
        <KPI label="Orders" value={kpis.orders || 0} />
        <KPI label="Reorders" value={kpis.reorders || 0} />
        <KPI label="Budget Used (%)" value={kpis.budget_used || 0} />
      </div>

      <select value={view} onChange={(e) => setView(e.target.value)}>
        <option value="monthly">Monthly (Bar)</option>
        <option value="weekly">Weekly (Line)</option>
      </select>

      <h3>{chartConfig.title}</h3>

      {chartConfig.type === "bar" ? (
        <SpendBarChart data={chartConfig.data} />
      ) : (
        <TrendLineChart data={chartConfig.data} />
      )}
    </>
  );
}
