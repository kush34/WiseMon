import Login from '../components/Login'
import ThemeToggle from '../components/theme-toggle'

const Authenticate = () => {

  return (
    <div className='flex bg-background text-foreground'>
      <div className="hidden left w-1/2 bg-sidebar text-sidebar-foreground h-screen xl:flex justify-center items-center relative">
        <div className="heading text-2xl font-semibold">
            Move towards<br/>
            <span className='text-6xl'>
                Better Future
            </span>
        </div>
        <div className="absolute top-5 right-5">
          <ThemeToggle className='text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground' />
        </div>
      </div>
      <div className="right w-full xl:w-1/2 bg-muted h-screen flex justify-center items-center">
        <Login/>
      </div>
    </div>
  )
}

export default Authenticate
