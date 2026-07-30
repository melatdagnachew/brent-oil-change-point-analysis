import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

function PriceChart({ prices, events }) {
  if (!prices || prices.length === 0) return null;

  // Reduce points for performance
  const chartData = prices.filter((_, index) => index % 10 === 0);

  return (
    <div className="chart-container">
      <h2>Historical Brent Oil Prices</h2>

      <ResponsiveContainer width="100%" height={500}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis
            dataKey="Date"
            tick={{ fontSize: 11 }}
            minTickGap={35}
          />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="Price"
            stroke="#2563eb"
            strokeWidth={2}
            dot={false}
          />

          {/* Event markers */}
          {events?.map((event, index) => (
            <ReferenceLine
              key={index}
              x={event.Date}
              stroke="red"
              strokeDasharray="4 4"
              label={{
                value: event.Event,
                angle: -90,
                position: "insideTop",
                fontSize: 10,
              }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default PriceChart;