import { useEffect, useState, useMemo } from "react";
import api from "../api/axios";
import KPI from "../components/KPI";
import SpendBarChart from "../charts/SpendBarChart";
import TrendLineChart from "../charts/TrendLineChart";

export default function SellerDashboard() {
  const [data, setData] = useState(null);
  const [view, setView] = useState("monthly");

  useEffect(() => {
    api.get("dashboard/seller/")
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
        title: "Monthly Seller Performance",
        type: "bar",
        data: charts.monthly_spend || []
      };
    }

    if (view === "weekly") {
      return {
        title: "Weekly Seller Activity",
        type: "line",
        data: charts.weekly_usage || []
      };
    }

    return {
      title: "Yearly Seller Growth",
      type: "line",
      data: charts.yearly_growth || []
    };
  }, [view, charts]);

  if (!data) return <p className="loading">Loading...</p>;

  return (
    <div className="seller-dashboard">
      <h1>Seller Dashboard</h1>

      {/* KPI SECTION */}
      <div className="kpi-row">
        <KPI label="Active Products" value={kpis.active_products || 0} />
        <KPI label="Out of Stock" value={kpis.out_of_stock || 0} />
        <KPI label="Total Sellers" value={kpis.total_sellers || 0} />
        <KPI label="Active Sellers" value={kpis.active_sellers || 0} />
        <KPI label="Seller Growth (%)" value={kpis.seller_growth || 0} />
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
