import Navigation from './components/Navigation'
import { useNavigate } from 'react-router-dom'

const App = () => {
  const navigate = useNavigate();
  return (
    <div className='bg-background text-foreground w-full h-screen'>
      <div className='p-2'>
        <Navigation/>
      </div>
      <div className='flex flex-col md:flex-row m-10'>
        <div className='md:w-1/2 flex items-center justify-center'>
          <img className='w-3/4' src="main.png" alt="WiseMon finance illustration" />
        </div>
        <div className="md:w-1/2 h-[35vh] md:h-[70vh] flex flex-col justify-center items-center">
          <div className='flex flex-col text-xl md:text-4xl font-light'>
            Your Ultimate
            <span className='text-2xl md:text-6xl font-medium'>
              Finance Guide
            </span>
          </div>
          <div>
            <button
              onClick={() => navigate('/register')}
              className='bg-primary text-primary-foreground hover:bg-primary/90 font-bold ease-in duration-120 rounded px-5 py-2 m-5 cursor-pointer'
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
      <div className="flex justify-center items-center text-muted-foreground font-medium">
        Made by AARC Team
      </div>
    </div>
  )
}

export default App
