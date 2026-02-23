
import { useEffect, useState } from "react"
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts"

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000"

export default function App() {
  const [kpis, setKpis] = useState({})
  const [sales, setSales] = useState([])

  useEffect(() => {
    fetch(`${API_BASE}/kpis`)
      .then(res => res.json())
      .then(setKpis)

    fetch(`${API_BASE}/sales`)
      .then(res => res.json())
      .then(setSales)
  }, [])

  return (
    <div style={{ padding: 40, fontFamily: "sans-serif" }}>
      <h1>Analytics Dashboard</h1>

      <div style={{ display: "flex", gap: 40 }}>
        <div>
          <h3>Revenue</h3>
          <p>${kpis.revenue}</p>
        </div>
        <div>
          <h3>Users</h3>
          <p>{kpis.users}</p>
        </div>
        <div>
          <h3>Churn Rate</h3>
          <p>{kpis.churn_rate}%</p>
        </div>
      </div>

      <h2>Monthly Sales</h2>

      <LineChart width={600} height={300} data={sales}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="sales" stroke="#8884d8" />
      </LineChart>
    </div>
  )
}
