import React, { useContext } from "react";
import { BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import styles from "./style.module.css";
import { useRouter } from "next/navigation";
import { Context } from "@/store/store";

const colors = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "red", "pink"];

const getPath = (x, y, width, height) => {
  return `M${x},${y + height}C${x + width / 3},${y + height} ${x + width / 2},${y + height / 3}
  ${x + width / 2}, ${y}
  C${x + width / 2},${y + height / 3} ${x + (2 * width) / 3},${y + height} ${x + width}, ${y + height}
  Z`;
};

const Barchart = ({ data, title }) => {
  const { setLoading } = useContext(Context);
  const router = useRouter();
  const TriangleBar = (props) => {
    const { fill, x, y, width, height } = props;
    return (
      <path
        d={getPath(x, y, width, height)}
        stroke="none"
        fill={fill}
        style={{ cursor: "pointer" }} // Add pointer cursor for the custom shape
      />
    );
  };

  // Click handler function
  const handleClick = (data, index) => {
    setLoading(true);
    router.push(`/authenticated/view/${data.name}`);
  };

  // Custom tick formatter to wrap long names
  const renderXAxisTick = ({ x, y, payload }) => {
    const words = payload.value.split(" ");
    const offset = 10; // Adjust this value to move the ticks down further
    return (
      <g transform={`translate(${x},${y + offset})`} style={{ cursor: "pointer" }} onClick={() => handleClick({ name: payload.value, clients: data.find((d) => d.name === payload.value).clients })}>
        {words.map((word, index) => (
          <text
            key={index}
            x={0}
            y={index * 12} // Adjust spacing between lines
            textAnchor="middle"
            fill="#666"
          >
            {word}
          </text>
        ))}
      </g>
    );
  };

  if (!data.length > 0) {
    return (
      <div className={styles.chartContainer}>
        <h2 className={styles.pieChartHeading}>{title}</h2>
        <p style={{ fontSize: "1.5rem" }}>No clients... </p>
      </div>
    );
  }

  const isDataAvailable = data.every((ele) => {
    return ele.clients === 0;
  });
  if (isDataAvailable) {
    return (
      <div className={styles.chartContainer}>
        <h2 className={styles.chartHeading}>No data to show of {title}</h2>
      </div>
    );
  }

  return (
    <div className={styles.chartContainer}>
      <h2 className={styles.chartHeading}>{title}</h2>
      <div className={styles.mainChart}>
        {/* Wrap BarChart with ResponsiveContainer */}
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={data} margin={{ top: 20, right: 25, left: -15, bottom: 15 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" tick={renderXAxisTick} />
            <YAxis />
            <Tooltip cursor={{ fill: "transparent" }} />
            <Bar
              dataKey="clients"
              fill="#8884d8"
              shape={<TriangleBar />}
              label={{ position: "top" }}
              onClick={handleClick} // Click event for the entire bar
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} style={{ cursor: "pointer" }} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Barchart;
