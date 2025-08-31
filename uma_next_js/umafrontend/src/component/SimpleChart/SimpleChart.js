import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import styles from "./style.module.css";

const SimpleChart = ({ data, title }) => {
  // Click handler for the bars
  const handleBarClick = (data) => {
    alert("clicked", data);
    console.log("Clicked on:", data); // You can replace this with any action you want
  };

  return (
    <div className={styles.chartContainer}>
      <h2 className={styles.chartHeading}>{title}</h2>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }} // Control margin around the chart
        >
          {/* Add XAxis to show the bar names */}
          <XAxis dataKey="name" tick={{ cursor: "pointer" }} />

          {/* Add YAxis to show the range of client counts */}
          <YAxis />

          {/* Add Tooltip to show data on hover */}
          <Tooltip />

          {/* Render Bars with an onClick handler */}
          <Bar
            dataKey="clients" // Reference the "uv" value in the data
            fill="#8884d8" // Set a single color for all bars
            barSize={40} // Fixed bar width to ensure only one bar per column
            cursor="pointer" // Set cursor to pointer on hover
            onClick={(data) => handleBarClick(data)} // Handle click event, passing the data
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SimpleChart;
