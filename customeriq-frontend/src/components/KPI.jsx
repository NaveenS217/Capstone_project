// export default function KPI({ title, value }) {
//   return (
//     <div className="kpi-card">
//       <h4>{title}</h4>
//       <p>{value}</p>
//     </div>
//   );
// }

export default function KPI({ label, value }) {
  return (
    <div className="kpi-card">
      <div className="kpi-label">{label}</div>
      <div className="kpi-value">{value}</div>
    </div>
  );
}

