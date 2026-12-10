import { useNavigate } from 'react-router-dom'
import ThemeToggle from './theme-toggle'

const Navigation = () => {
  const navigate = useNavigate()

  return (
    <div className='bg-card text-card-foreground border border-border p-5 rounded flex justify-between items-center'>
        <div className="brand font-bold text-2xl ml-10 cursor-pointer" onClick={() => navigate('/')}>
            WiseMon
        </div>
        <div className="navlinks flex items-center justify-around mr-10 gap-2">
            <ThemeToggle />
            <button
              className='bg-primary text-primary-foreground hover:bg-primary/90 font-bold ease-in duration-120 rounded px-5 py-2 cursor-pointer'
              onClick={() => navigate('/authenticate')}
            >
                Login
            </button>
            <button
              className='bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground rounded px-4 py-2 cursor-pointer'
              onClick={() => navigate('/register')}
            >
                Sign Up
            </button>
        </div>
    </div>
  )
}

export default Navigation
