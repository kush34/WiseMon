import {useEffect, useState} from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
const NewsComp = () => {
    const navigate = useNavigate();
    const [news, setNews] = useState([]);
    const fetchNews = async ()=>{
        let token = JSON.parse(localStorage.getItem("Token"));
        if(!token){
          navigate('/')
        }
        axios.get(`${import.meta.env.VITE_URL}/user/news`,
          {headers: {
            Authorization: `Bearer ${token}`,
          }})
          .then((res)=>{
            setNews(res.data.articles)
          })
    }
    useEffect(()=>{
        fetchNews()
    },[])
    return (
    <div>
        <ul className='text-sm'>
        {news.slice(0, 5).map((article, index) => (
          <li key={index} className='bg-card text-card-foreground border border-border m-2 p-2'>
            <a href={article.url} target="_blank" rel="noopener noreferrer">
                <img src={`${article.urlToImage}`} alt="" />
              {article.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default NewsComp
