import { BarElement, CategoryScale, Chart as ChartJS, Legend, LinearScale, Title, Tooltip } from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const BarChartCard = ({ title, dataSet, label, valueKey = "quantity", backgroundColor = "#0ea5e9" }) => {
  const data = {
    labels: dataSet.map((item) => item.label),
    datasets: [
      {
        label,
        data: dataSet.map((item) => item[valueKey]),
        backgroundColor
      }
    ]
  };

  return (
    <div className="card p-5">
      <h3 className="font-display text-lg font-semibold">{title}</h3>
      <div className="mt-4 h-72">
        <Bar data={data} options={{ responsive: true, maintainAspectRatio: false }} />
      </div>
    </div>
  );
};

export default BarChartCard;
