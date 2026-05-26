import {
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LineElement,
  LinearScale,
  PointElement,
  Title,
  Tooltip
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const LineChartCard = ({ title, dataSet, label, borderColor = "#2563eb", backgroundColor = "rgba(37, 99, 235, 0.15)" }) => {
  const data = {
    labels: dataSet.map((item) => item.label),
    datasets: [
      {
        label,
        data: dataSet.map((item) => item.sales ?? item.revenue),
        borderColor,
        backgroundColor,
        tension: 0.35,
        fill: true
      }
    ]
  };

  return (
    <div className="card p-5">
      <h3 className="font-display text-lg font-semibold">{title}</h3>
      <div className="mt-4 h-72">
        <Line data={data} options={{ responsive: true, maintainAspectRatio: false }} />
      </div>
    </div>
  );
};

export default LineChartCard;
