import { useNavigate } from "react-router-dom";

const cards = [
  { title: "Admin", desc: "Users & analytics", path: "/admin" },
  { title: "Buyer", desc: "Orders & spend", path: "/buyer" },
  { title: "Seller", desc: "Sales & performance", path: "/seller" },
  { title: "Finance", desc: "Invoices & growth", path: "/finance" },
];

export default function OverviewDashboard() {
  const navigate = useNavigate();

  return (
    <>
      <h1>Overview</h1>

      <div className="overview-grid">
        {cards.map(card => (
          <div
            key={card.title}
            className="overview-card"
            onClick={() => navigate(card.path)}
          >
            <h3>{card.title}</h3>
            <p>{card.desc}</p>
            <span>Open →</span>
          </div>
        ))}
      </div>
    </>
  );
}
