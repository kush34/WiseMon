import { useNavigate } from 'react-router-dom'

const tiles = [
  { label: 'Budget', to: '/budget' },
  { label: 'Transaction', to: '/transaction' },
  { label: 'Debt', to: '/debt' },
  { label: 'Goals', to: '/goals' },
];

const MenuTiles = () => {
    const navigate = useNavigate();
  return (
    <div className='m-5 flex gap-5 justify-center items-center'>
        {tiles.map(({ label, to }) => (
          <button
            key={to}
            onClick={()=>navigate(to)}
            className="bg-card text-card-foreground border border-border hover:bg-accent hover:text-accent-foreground w-1/5 h-10 rounded-xl flex items-center justify-center font-semibold cursor-pointer"
          >
            {label}
          </button>
        ))}
    </div>
  )
}

export default MenuTiles
