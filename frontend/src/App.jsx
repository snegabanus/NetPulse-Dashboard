import Dashboard from "./pages/Dashboard";
import Orders from "./pages/Orders";
import { useState } from "react";
import DashboardConfig from "./pages/DashboardConfig";

function App() {
  const [page, setPage] = useState("dashboard");

  return (
    <div>

      {/* ✅ NAVBAR */}
      <div className="navbar">
        <button onClick={() => setPage("dashboard")}>
          Dashboard
        </button>

        <button onClick={() => setPage("orders")}>
          Orders
        </button>

        <button onClick={() => setPage("config")}>
          Configure Dashboard
        </button>
      </div>

      {/* ✅ PAGE CONTENT */}
      <div className="container">
        {page === "dashboard" && <Dashboard />}
        {page === "orders" && <Orders />}
        {page === "config" && <DashboardConfig />}
      </div>

    </div>
  );
}

export default App;