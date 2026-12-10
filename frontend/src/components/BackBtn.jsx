import PropTypes from "prop-types";
import { useNavigate } from 'react-router-dom'
import ThemeToggle from './theme-toggle'

const BackBtn = (props) => {
    const navigate = useNavigate()
  return (
    <div className='flex items-center gap-2 justify-end'>
      <ThemeToggle />
      <button
        onClick={()=>navigate(`${props.to ? `${props.to}`:"/home"}`)}
        className='px-5 py-2 w-18 bg-primary text-primary-foreground hover:bg-primary/90 rounded cursor-pointer'
      >
        Back
      </button>
    </div>
  )
}

BackBtn.propTypes = {
  to: PropTypes.string,
};

export default BackBtn
