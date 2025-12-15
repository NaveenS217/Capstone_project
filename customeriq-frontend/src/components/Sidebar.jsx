// import "../styles/sidebar.css";
// import { logout } from "../utils/auth";

// export default function Sidebar() {
//   return (
//     <div className="sidebar">
//       <h3>CustomerIQ</h3>
//       <a href="/dashboard">Dashboard</a>
//       <a href="#">Reports</a>
//       <a href="#">Settings</a>
//       <button onClick={logout}>Logout</button>
//     </div>
//   );
// }

import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>CustomerIQ</h2>
      <p className="subtitle">B2B Analytics</p>

      <nav>
        <NavLink to="/">Overview</NavLink>
        <NavLink to="/admin">Admin</NavLink>
        <NavLink to="/buyer">Buyer</NavLink>
        <NavLink to="/finance">Finance</NavLink>
        <NavLink to="/seller">Seller</NavLink>
      </nav>

      <div className="sidebar-footer">
        © 2025 CustomerIQ
      </div>
    </aside>
  );
}

