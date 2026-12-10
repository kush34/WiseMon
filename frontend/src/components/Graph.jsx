import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { useThemeColors } from '../lib/theme-colors';
import PropTypes from "prop-types";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

const Graph = ({expenseData}) => {
  const colors = useThemeColors();
  const options = {
    responsive: true,
    scales:{
      x: {
        ticks: { color: colors.mutedForeground },
        grid: {
            display: false
        }
    },
    y: {
      display: false,
        grid: {
            display: false
        }
    }
    },
    plugins: {
      legend: {
        labels: { color: colors.foreground }
      }
    }
  }
  const labels=expenseData.map((expense) => {
    const date = new Date(expense.createdAt);
    return date.toLocaleDateString();
  });
  const amounts = expenseData.map((expense) => expense.amount);
  const chartData = {
    labels: labels,
    datasets: [
      {
        label: "Expenses",
        data: amounts,
        borderColor: colors.primary,
        backgroundColor: colors.chartArea,
        tension: 0.4,
        pointBackgroundColor: colors.primary,
      },
    ],
  };
  return (
    <div className='flex flex-col md:flex-row bg-card text-card-foreground border border-border m-5 h-full rounded-xl justify-between'>
      <div className='flex justify-center items-center w-full md:w-4/5 h-full'>
      <Line data={chartData} options={options} />
      </div>
      <div className='flex flex-row gap-5 md:flex-col justify-end items-end m-2 md:m-5'>
        <span className='text-lg md:text-xl text-muted-foreground'>Balance</span>
        <span className='text-2xl md:text-6xl font-medium'>26,312</span>
      </div>
    </div>
  )
}

export default Graph

Graph.propTypes = {
  expenseData: PropTypes.arrayOf(
    PropTypes.shape({
      amount: PropTypes.number,
      createdAt: PropTypes.string,
    })
  ),
};

Graph.defaultProps = {
  expenseData: [],
};
