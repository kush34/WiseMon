import { useEffect, useMemo, useState } from 'react'
import {useParams, useNavigate} from 'react-router-dom';
import axios from 'axios';
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from "chart.js";
import BackBtn from '../components/BackBtn';
import NewsCard from '../components/NewsCard';
import { useThemeColors } from '../lib/theme-colors';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const StockInfo = () => {
    const id = useParams();
    const navigate = useNavigate();
    const colors = useThemeColors();
    const [loading,setLoading] = useState(true);
    const [priceHistory, setPriceHistory] = useState(null);
    const [stockDetails, setStockDetails] = useState(null);
    const [stockNews, setStockNews] = useState();
    const options = {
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
    const getStockHistory = async ()=>{
        let token = JSON.parse(localStorage.getItem("Token"));
        if(!token){
            navigate('/')
        }
        await axios.post(`${import.meta.env.VITE_URL}/user/getStockInfo`,{
          symbol:id.id
        },
          {headers: {
          Authorization: `Bearer ${token}`,
          }})
        .then((res)=>{
          setPriceHistory(
            res.data.map((item) => ({
              label: new Date(item.date).toLocaleDateString(),
              price: item.close,
            }))
          );
        })

        setLoading(false);
    }
    const getStockNews = async ()=>{
      let token = JSON.parse(localStorage.getItem("Token"));
      if(!token){
          navigate('/')
      }
      await axios.post(`${import.meta.env.VITE_URL}/user/getStockNews`,{
        symbol:id.id
      },
        {headers: {
        Authorization: `Bearer ${token}`,
        }})
      .then((res)=>{
        setStockNews(res.data.news);
      })

      setLoading(false);
    }
    const getStockParams = async ()=>{
      let token = JSON.parse(localStorage.getItem("Token"));
      if(!token){
          navigate('/')
      }
      await axios.post(`${import.meta.env.VITE_URL}/user/getStockParams`,{
        symbol:id.id
      },
        {headers: {
        Authorization: `Bearer ${token}`,
        }})
      .then((res)=>{
        setStockDetails(res.data);
      })

      setLoading(false);
    }
    const chartData = useMemo(() => {
      if (!priceHistory) return null;
      return {
        labels: priceHistory.map((item) => item.label),
        datasets: [
          {
            label: `${id.id} Stock Price`,
            data: priceHistory.map((item) => item.price),
            borderColor: colors.primary,
            backgroundColor: colors.chartArea,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: colors.primary,
          },
        ],
      };
    }, [priceHistory, colors, id.id]);

    useEffect(()=>{
        getStockHistory();
        getStockParams();
        getStockNews();
    },[])
  return (
    <div className='w-full h-screen bg-background text-foreground'>
      <div className='m-5'>
        <BackBtn to="/investment"/>
      </div>
       <div className="p-4 rounded-xl w-full h-4/5 flex justify-center items-center">
        {loading ?  <p className='text-muted-foreground'>Loading chart...</p> : chartData ? <Line data={chartData} options={options}/> : <p className='text-muted-foreground'>No data available</p>}
      </div>
      <div className='flex justify-center'>
        {stockDetails &&
        <div className="summaryDe flex gap-5 flex-wrap w-3/4">
          <div>PE Ratio:<span className='font-medium'>{stockDetails.peRatio}</span> </div>
          <div>Market Cap.: <span className='font-medium'>{stockDetails.marketCap}</span></div>
          <div>Dividend Yield: <span className='font-medium'>{stockDetails.dividendYield}</span></div>
          <div>Previous Close: <span className='font-medium'>{stockDetails.previousClose}</span></div>
          <div>52-Week High: <span className='font-medium'>{stockDetails.fiftyTwoWeekHigh}</span></div>
          <div>52-Week Low:<span className='font-medium'>{stockDetails.fiftyTwoWeekLow}</span></div>
          <div>Profit Margin: <span className='font-medium'>{stockDetails.profitMargins}</span></div>
          <div>Return On Equity: <span className='font-medium'>{stockDetails.returnOnEquity}</span></div>
        </div>
        }
      </div>
      <div className="news h-screen flex flex-col justify-center m-5 gap-4">
        {stockNews && stockNews.map((news)=>{
          return(
            <NewsCard key={news.link || news.title} news ={news}/>
          )
        })
        }
      </div>
    </div>
  )
}

export default StockInfo
