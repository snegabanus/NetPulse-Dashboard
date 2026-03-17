import { useDrop } from "react-dnd";
import { useState } from "react";
import RevenueChart from "./RevenueChart";
import OrdersTable from "./OrdersTable";

function Canvas() {

  const [widgets, setWidgets] = useState([]);

  const [{ isOver }, drop] = useDrop(() => ({
    accept: "WIDGET",
    drop: (item) => {
      console.log("Dropped:", item.type); // ✅ debug
      setWidgets((prev) => [...prev, item.type]);
    },
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
    }),
  }));

  return (
    <div
      ref={drop}
      style={{
        minHeight: "300px",
        border: "2px dashed #38bdf8",
        padding: "20px",
        borderRadius: "10px",
        background: isOver ? "#0ea5e9" : "#0f172a",
        transition: "0.3s",
      }}
    >
      <h3>Dashboard Canvas</h3>

      {/* ✅ EMPTY MESSAGE */}
      {widgets.length === 0 && (
        <p style={{ color: "#94a3b8" }}>
          Drag and drop widgets here 👇
        </p>
      )}

      {/* ✅ RENDER WIDGETS */}
      {widgets.map((w, index) => {

        // 📊 BAR CHART
        if (w === "Bar Chart") {
          return (
            <div key={index} style={{ marginTop: "20px" }}>
              <RevenueChart />
            </div>
          );
        }

        // 📋 TABLE
        if (w === "Table") {
          return (
            <div key={index} style={{ marginTop: "20px" }}>
              <OrdersTable />
            </div>
          );
        }

        // 🔢 KPI CARD
        if (w === "KPI Card") {
          return (
            <div
              key={index}
              style={{
                background: "#1e293b",
                padding: "15px",
                borderRadius: "10px",
                marginTop: "20px",
              }}
            >
              <h3>Total Revenue</h3>
              <p>$5000</p>
            </div>
          );
        }

        // ❌ OTHER WIDGETS
        return (
          <div
            key={index}
            style={{
              background: "#1e293b",
              padding: "15px",
              borderRadius: "10px",
              marginTop: "20px",
            }}
          >
            {w} (Coming Soon)
          </div>
        );

      })}
    </div>
  );
}

export default Canvas;