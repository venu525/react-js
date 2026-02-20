import React from "react";
import Card from "../components/Card";
import { Outlet } from "react-router-dom";
function Dashboard() {
  return (
    <div style={{ padding: 20 }}>
      <h2>Dashboard</h2>

      <div style={{ display: "flex", gap: 20 }}>
        <Card title="Users" value="120" />
        <Card title="Orders" value="75" />
        <Card title="Revenue" value="$5400" />
      </div>

      {/* ⭐ PASTE HERE */}
      <Outlet />

    </div>
  );
}
export default Dashboard;

