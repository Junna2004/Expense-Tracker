import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import './index.css'

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

const data = [
  { name: "Food", value: 400 },
  { name: "Rent", value: 400 },
  { name: "Travel", value: 200 },
  { name: "Shopping", value: 100 },
  {name: "Others", value:50},
];

const Piechart = () => {
  return (
    <div className="bg-container">
      <h3>Expenses By Category</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" outerRadius={100} label>
            {data.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>

          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Piechart;