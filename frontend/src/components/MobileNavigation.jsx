import { BrainCircuit, House, IndianRupee, Newspaper, Plus, RadioTower, UserRound } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import ThemeToggle from './theme-toggle'

const items = [
  { to: '/home', icon: House, label: 'Home' },
  { to: '/analyze', icon: BrainCircuit, label: 'Analyze' },
  { to: '/addExpense', icon: Plus, label: 'Add expense' },
  { to: '/communities', icon: RadioTower, label: 'Communities' },
  { to: '/blog', icon: Newspaper, label: 'Blog' },
  { to: '/investment', icon: IndianRupee, label: 'Investment' },
];

const MobileNavigation = () => {
  const navigate = useNavigate();
  return (
    <div className='bg-sidebar text-sidebar-foreground w-full h-12 rounded'>
        <ul className='flex justify-around items-center'>
                {items.map(({ to, icon: Icon, label }) => (
                  <li key={to}>
                    <button
                      type="button"
                      aria-label={label}
                      title={label}
                      onClick={()=>navigate(to)}
                      className='mx-1 my-3 cursor-pointer flex gap-2 bg-transparent hover:text-sidebar-accent-foreground'
                    >
                      <Icon />
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    aria-label="Profile"
                    title="Profile"
                    onClick={()=>navigate('/profile')}
                    className='mx-1 my-3 cursor-pointer flex gap-2 bg-transparent hover:text-sidebar-accent-foreground'
                  >
                    <UserRound />
                  </button>
                </li>
                <li>
                  <ThemeToggle className='text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground' />
                </li>
        </ul>
    </div>
  )
}

export default MobileNavigation
