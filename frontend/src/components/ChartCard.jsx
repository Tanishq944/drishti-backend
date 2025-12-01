import { Card, CardContent } from "@mui/material";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const data = [
  { time: "10:00", count: 12 },
  { time: "10:05", count: 20 },
  { time: "10:10", count: 30 },
  { time: "10:15", count: 22 },
  { time: "10:20", count: 35 },
];

export default function ChartCard() {
  return (
    <Card className="rounded-2xl shadow-md">
      <CardContent>
        <h2 className="text-xl font-semibold mb-2">Crowd Density Over Time</h2>
        <LineChart width={350} height={200} data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="count" stroke="#2563eb" strokeWidth={2} />
        </LineChart>
      </CardContent>
    </Card>
  );
}
