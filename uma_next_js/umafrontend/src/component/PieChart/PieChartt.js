"use client";
import React, { useContext, useState } from "react"; // Import useState
import styles from "./style.module.css";
import { PieChart, Pie, Tooltip, Cell, ResponsiveContainer } from "recharts";
import { useRouter } from "next/navigation";
import { Context } from "@/store/store";

const PieChartt = ({ data, title, COLORS }) => {
  const { setLoading } = useContext(Context);
  const router = useRouter();

  const RADIAN = Math.PI / 180;

  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text x={x} y={y} fill="white" textAnchor={x > cx ? "start" : "end"} dominantBaseline="central">
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  function handleClick(data) {
    setLoading(true);
    router.push(`/authenticated/view/${data.name}`);
  }

  // Check if data is valid and if it's not empty
  // if (!Array.isArray(data) || data.length === 0) {
  //   return (
  //     <div className={styles.pieChartContainer}>
  //       <h2 className={styles.pieChartHeading}>{title}</h2>
  //       <p style={{ fontSize: "1.5rem" }}>No clients... </p>
  //     </div>
  //   );
  // }

  // Handle cases where all clients are 0
  const isDataAvailable = data.every((ele) => ele.clients === 0);
  if (isDataAvailable) {
    return (
      <div className={styles.pieChartContainer}>
        <h2 className={styles.pieChartHeading}>No data to show for {title}</h2>
      </div>
    );
  }

  // Clean data and ensure clients are valid numbers (replace NaN with 0)
  const validData = data.map((entry) => ({
    ...entry,
    clients: isNaN(entry.clients) ? 0 : entry.clients, // If clients is NaN, set to 0
  }));

  return (
    <div className={styles.pieChartContainer}>
      <h2 className={styles.pieChartHeading}>{title}</h2>
      <ResponsiveContainer width="100%" height="100%" style={{ outline: "none" }}>
        <PieChart style={{ outline: "none" }}>
          <Pie data={validData} cx="50%" cy="50%" labelLine={false} label={renderCustomizedLabel} outerRadius={75} dataKey="clients" style={{ outline: "none" }}>
            {validData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS?.length]}
                style={{ cursor: "pointer", outline: "none" }}
                onMouseDown={() => handleClick(entry)} // Handle click on each Cell
              />
            ))}
          </Pie>
          <Tooltip itemStyle={{ padding: "0px", color: "var(--gold)", fontWeight: "bold" }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PieChartt;
