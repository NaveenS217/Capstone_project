import { useEffect, useState, useMemo } from "react";
import api from "../api/axios";
import KPI from "../components/KPI";
import SpendBarChart from "../charts/SpendBarChart";
import TrendLineChart from "../charts/TrendLineChart";

const PAGE_SIZE = 6;

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [page, setPage] = useState(1);
  const [view, setView] = useState("monthly");

  useEffect(() => {
    api.get("dashboard/admin/")
      .then(res => setData(res.data))
      .catch(console.error);
  }, []);

  const charts = data?.charts || {};
  const kpis = data?.kpis || {};

  /* ---------- DATA MAPPING ---------- */
  const chartConfig = useMemo(() => {
    if (view === "monthly") {
      return {
        type: "bar",
        title: "Monthly Performance",
        data: charts.monthly_spend || []
      };
    }

    if (view === "weekly") {
      return {
        type: "line",
        title: "Weekly Performance",
        data: charts.weekly_usage || []
      };
    }

    return {
      type: "line",
      title: "Yearly Performance",
      data: charts.yearly_growth || []
    };
  }, [view, charts]);

  const totalPages = Math.max(
    1,
    Math.ceil(chartConfig.data.length / PAGE_SIZE)
  );

  const paginatedData = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return chartConfig.data.slice(start, start + PAGE_SIZE);
  }, [chartConfig.data, page]);

  if (!data) return <p>Loading...</p>;

  return (
    <>
      <h1>Admin Dashboard</h1>

      {/* KPI SECTION */}
      <div className="kpi-row">
        <KPI label="Users" value={kpis.total_users || 0} />
        <KPI label="Companies" value={kpis.total_companies || 0} />
        <KPI label="Revenue" value={`₹${kpis.total_revenue || 0}`} />
        <KPI label="Net Profit" value={`₹${kpis.net_profit || 0}`} />
      </div>

      {/* VIEW SELECTOR */}
      <select
        value={view}
        onChange={(e) => {
          setView(e.target.value);
          setPage(1);
        }}
      >
        <option value="monthly">Monthly (Bar)</option>
        <option value="weekly">Weekly (Line)</option>
        <option value="yearly">Yearly (Line)</option>
      </select>

      {/* CHART TITLE */}
      <h3>{chartConfig.title}</h3>

      {/* CHART RENDER */}
      <div className="chart-container">
        {chartConfig.type === "bar" ? (
          <SpendBarChart data={paginatedData} />
        ) : (
          <TrendLineChart data={paginatedData} />
        )}
      </div>

      {/* PAGINATION */}
      <div className="pagination">
        <button disabled={page === 1} onClick={() => setPage(p => p - 1)}>
          Prev
        </button>

        <span>{page} / {totalPages}</span>

        <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>
          Next
        </button>
      </div>
    </>
  );
}
