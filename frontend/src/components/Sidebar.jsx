import { House, BrainCircuit, RadioTower, Newspaper, IndianRupee, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ThemeToggle from './theme-toggle';

const navItems = [
  { label: 'Home', to: '/home', icon: House },
  { label: 'Analyze', to: '/analyze', icon: BrainCircuit },
  { label: 'Communities', to: '/communities', icon: RadioTower },
  { label: 'Blog', to: '/blog', icon: Newspaper },
  { label: 'Investment', to: '/investment', icon: IndianRupee },
  { label: 'Add Expense', to: '/addExpense', icon: Plus },
];

const Sidebar = () => {
    const navigate = useNavigate();
  return (
    <div className='bg-sidebar text-sidebar-foreground h-screen flex flex-col'>
        <div className="brand-title font-bold p-5 text-2xl">
            WiseMon
        </div>
        <div className="navlinks p-5 text-xl flex-1">
            <ul>
                {navItems.map(({ label, to, icon: Icon }) => (
                  <li
                    key={to}
                    onClick={()=>navigate(to)}
                    className='mx-1 my-5 cursor-pointer flex items-center gap-2 hover:text-sidebar-accent-foreground hover:bg-sidebar-accent rounded px-2 py-1'
                  >
                    <Icon />{label}
                  </li>
                ))}
            </ul>
        </div>
        <div className="flex items-center justify-between p-5">
          <ThemeToggle className='text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground' />
          <div onClick={()=>navigate('/profile')} className="profile flex items-center justify-start cursor-pointer hover:text-sidebar-accent-foreground">
            <div className="image-profile">
                <img
                className='mx-2 my-2 w-10 h-10 rounded-full'
                src={"https://img.freepik.com/free-vector/illustration-businessman_53876-5856.jpg"} alt="User avatar" />
            </div>
            <div className="username text-base">UserfromBackend</div>
          </div>
        </div>
    </div>
  )
}

export default Sidebar
