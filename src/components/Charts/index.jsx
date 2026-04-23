import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid} from "recharts";
import './index.css'
const data = [
  { day: "Sun" , amount: 200 },
  { day: "Mon", amount: 400 },
  { day: "Tue", amount: 300 },
  {day: "Wed", amount: 500},
  {day: "Thu", amount:800},
  {day: "Fri", amount:600},
  {day: "Sat", amount:8900},

];
const Charts=()=>{
    return (
        <>
        <div className="bg-container">
         <p>30-Day Spending Trend</p>
        <LineChart width={400} height={300} data={data}>
       
      <XAxis dataKey="day" />
      <YAxis />
      <Tooltip />
      <CartesianGrid  />
      <Line  dataKey="amount"  />
    </LineChart>
    
    </div>
        </>
    )

}
export  default Charts