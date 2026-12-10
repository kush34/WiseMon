// Import dependencies
import { ArcElement, Legend, Tooltip } from "chart.js";
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS } from 'chart.js';
import { useThemeColors } from '../lib/theme-colors';
import PropTypes from "prop-types";

// Register the required components
ChartJS.register(ArcElement, Tooltip, Legend);

const PieChart = ({Data}) => {
    const colors = useThemeColors();
    const getCategoryTotals = (data) => {
        const totals = {};
        if (!data || !Array.isArray(data)) return totals; // Safety check to avoid errors
        data.forEach(({ category, amount }) => {
          totals[category] = (totals[category] || 0) + amount;
        });
        return totals;
      };

      // Compute totals for categories
      const categoryTotals = getCategoryTotals(Data);

      // Define labels and dataset
      const labels = Object.keys(categoryTotals); // Extract category names
      const dataset = Object.values(categoryTotals); // Extract total amounts

      const data = {
        labels, // Categories
        datasets: [
          {
            label: 'Category Totals',
            data: dataset, // Totals for each category
            backgroundColor: colors.chart,
            hoverBackgroundColor: colors.chart,
            borderColor: colors.border,
            borderWidth: 1,
          },
        ],
      };
        // Chart options
    const options = {
        responsive: true,
        plugins: {
        legend: {
            position: 'bottom', // Position of the legend
            labels: { color: colors.foreground },
        },
        },
  };

  return (
    <div className='w-2/3 h-2/3'>
      <Pie data={data} options={options} />
    </div>
  );
};

export default PieChart;

PieChart.propTypes = {
  Data: PropTypes.arrayOf(
    PropTypes.shape({
      category: PropTypes.string,
      amount: PropTypes.number,
    })
  ),
};
