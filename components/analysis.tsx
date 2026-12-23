"use client";
import {
  BarChart,
  Bar,
  Rectangle,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

type ChartData = {
  name: string;
  views: number;
};

interface Props {
  data: ChartData[];
}

const SimpleBarChart = ({ data }: Props) => {
  return (
    <BarChart
      style={{
        width: "100%",
        maxWidth: "100%",
        maxHeight: "60vh",
        aspectRatio: 1.618,
      }}
      data={data}
      margin={{
        top: 5,
        right: 0,
        left: 0,
        bottom: 5,
      }}
    >
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Legend />
      <Bar
        dataKey="views"
        fill="#164B9F"
        activeBar={<Rectangle fill="#0B2E5C" stroke="#0B2E5C" />}
      />
    </BarChart>
  );
};

export default SimpleBarChart;
