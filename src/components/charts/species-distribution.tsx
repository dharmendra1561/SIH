"use client"

import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts"

const speciesData = [
  { family: "Scombridae", count: 145, percentage: 28 },
  { family: "Carangidae", count: 98, percentage: 19 },
  { family: "Lutjanidae", count: 76, percentage: 15 },
  { family: "Serranidae", count: 63, percentage: 12 },
  { family: "Labridae", count: 45, percentage: 9 },
  { family: "Others", count: 87, percentage: 17 },
]

const COLORS = ["#0ea5e9", "#10b981", "#f97316", "#ef4444", "#8b5cf6", "#64748b"]

export function SpeciesDistribution() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Bar Chart */}
      <div className="h-64">
        <h4 className="text-sm font-medium text-muted-foreground mb-4">Species Count by Family</h4>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={speciesData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis 
              dataKey="family" 
              stroke="#64748b"
              fontSize={10}
              angle={-45}
              textAnchor="end"
              height={60}
            />
            <YAxis stroke="#64748b" fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(255, 255, 255, 0.95)",
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
                boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)"
              }}
            />
            <Bar 
              dataKey="count" 
              fill="#0ea5e9"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Pie Chart */}
      <div className="h-64">
        <h4 className="text-sm font-medium text-muted-foreground mb-4">Distribution Percentage</h4>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={speciesData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={(entry: any) => `${entry.family.slice(0, 8)}... ${entry.percentage}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="count"
            >
              {speciesData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(255, 255, 255, 0.95)",
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
                boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)"
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}