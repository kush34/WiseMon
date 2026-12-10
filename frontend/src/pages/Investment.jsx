import { useState } from 'react'
import BackBtn from '../components/BackBtn'
import { Search, ChartLine } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import NewsComp from '../components/NewsComp';

const Investment = () => {
  const [stockList,setStockList] = useState([]);
  const [symbol,setSymbol] = useState();
  const navigate = useNavigate();
  const validate =  ()=>{
    if(!symbol || symbol === "") return false;
    return true;
  }

  const handleSubmit = async ()=>{
    let res = validate();
    if(res){
      getStockInfo();
    }
  }
  const getStockInfo = async ()=>{
    let token = JSON.parse(localStorage.getItem("Token"));
    if(!token){
        navigate('/')
    }
    axios.post(`${import.meta.env.VITE_URL}/user/getStock`,{
      symbol
    },
      {headers: {
      Authorization: `Bearer ${token}`,
      }})
    .then((res)=>{
      setStockList([...stockList,res.data]);
    })
}
  const handleChartClick = (code)=>{
    navigate(`${code}`)
  }
  return (
    <div className='bg-background text-foreground min-h-screen'>
      <div className="title text-2xl font-medium p-5">
        Investment
      </div>
      <div className='h-2/4 flex'>
        <div className='w-1/3 h-full overflow-scroll'>
          <div className='font-medium'>
            NEWS FEED
          </div>
          <div>
            <NewsComp/>
          </div>
        </div>
        <div className="searchedList h-full p-5 overflow-x-scroll flex flex-col gap-5 justify-center items-center w-full">
          {stockList && stockList.map((stock)=>{
            return (
            <div key={stock?.symbol || stock?.name} className='sm:text-sm md:text-lg xl:text-xl md:w-1/3 bg-sidebar text-sidebar-foreground rounded mt-2 p-3'>
              <div>
                Company Name : <span className='font-medium'>{stock?.name}</span>
              </div>
              <div>
                Current Price: {stock?.price}
              </div>
              <div>
              Change Percent : <span className={`font-medium ${stock.change<0 ? "text-destructive" : "text-success"}`}>{stock?.changePercent}</span>
              </div>
              <div onClick={()=>handleChartClick(stock.symbol)} className="chart hover:text-info ease-in cursor-pointer">
                <ChartLine />
              </div>
            </div>
            )
          })
          }
        </div>
      </div>
      <div className='w-full h-1/4 flex flex-col justify-center items-center'>
          <div className="title font-medium md:text-2xl m-5">
            Find Opportunities that secures your future 🔥
          </div>
          <div className='w-full flex items-center justify-center gap-5'>
            <input onChange={(e)=>setSymbol(e.target.value)} className='w-1/2 bg-input text-foreground placeholder:text-muted-foreground outline-none rounded-xl px-5 py-2' placeholder='seach for stocks' type="text" name="" id="" />
            <button onClick={handleSubmit} className='bg-primary text-primary-foreground hover:bg-primary/90 border border-border px-5 py-2 rounded cursor-pointer'> <Search /></button>
          </div>
      </div>

      <div className="backbtn mx-5">
        <BackBtn/>
      </div>
    </div>
  )
}

export default Investment
