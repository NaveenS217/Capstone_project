// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Login from "./auth/Login";
// import ProtectedRoute from "./auth/ProtectedRoute";
// import { getRole } from "./utils/auth";

// import AdminDashboard from "./dashboards/AdminDashboard";
// import BuyerDashboard from "./dashboards/BuyerDashboard";
// import FinanceDashboard from "./dashboards/FinanceDashboard";
// import SellerDashboard from "./dashboards/SellerDashboard";

// function DashboardRouter() {
//   const role = getRole();
//   if (role === "ADMIN") return <AdminDashboard />;
//   if (role === "BUYER") return <BuyerDashboard />;
//   if (role === "FINANCE") return <FinanceDashboard />;
//   return <SellerDashboard />;
// }

// export default function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Login />} />
//         <Route
//           path="/dashboard"
//           element={
//             <ProtectedRoute>
//               <DashboardRouter />
//             </ProtectedRoute>
//           }
//         />
//       </Routes>
//     </BrowserRouter>
//   );
// }

import { BrowserRouter, Routes, Route } from "react-router-dom";
import DashboardLayout from "./layout/DashboardLayout"
import OverviewDashboard from "./dashboards/OverviewDashboard";
import AdminDashboard from "./dashboards/AdminDashboard";
import BuyerDashboard from "./dashboards/BuyerDashboard";
import FinanceDashboard from "./dashboards/FinanceDashboard";
import SellerDashboard from "./dashboards/SellerDashboard";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<OverviewDashboard />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/buyer" element={<BuyerDashboard />} />
          <Route path="/finance" element={<FinanceDashboard />} />
          <Route path="/seller" element={<SellerDashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}


