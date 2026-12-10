import { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import ThemeToggle from '../components/theme-toggle';

const Register = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repassword, setRePassword] = useState("");
  const validate = ()=>{
    if(!name || !email || !password || !repassword){
      return false
    }
    if(password != repassword) return false;
    return true
  }
  const handleSubmit = async () => {
    const result = validate();
    if(!result) return;
    await axios
      .post(
        `${import.meta.env.VITE_URL}/user/register`,
        {
          name,
          email,
          password,
        },
        {
          Credentials: true,
        }
      )
      .then((res) => {
        if(res.status == 200){
            navigate('/authenticate');
        }
      });
  };
  return (
    <div className='flex bg-background text-foreground'>
      <div className="hidden left w-1/2 bg-sidebar text-sidebar-foreground h-screen xl:flex justify-center items-center relative">
        <div className="heading text-2xl font-semibold">
            Start Your <br/>
            <span className='text-6xl'>
                Finance Journey
            </span>
        </div>
        <div className="absolute top-5 right-5">
          <ThemeToggle className='text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground' />
        </div>
      </div>
      <div className="right w-full xl:w-1/2 bg-muted h-screen flex justify-center items-center">
      <div className='bg-card text-card-foreground border border-border w-2/3 md:w-1/2 h-1/2 rounded flex flex-col justify-center items-center '>
        <div className="head text-2xl font-semibold mb-5">
                Register
        </div>
        <div className='px-5 py-2'>
            <input onChange={(e)=>setName(e.target.value)} className='bg-input text-foreground placeholder:text-muted-foreground border-b border-border outline-none px-2 py-1' type="text" placeholder='enter your name' name="" id="" />
        </div>
        <div className='px-5 py-2'>
            <input onChange={(e)=>setEmail(e.target.value)} className='bg-input text-foreground placeholder:text-muted-foreground border-b border-border outline-none px-2 py-1' type="text" placeholder='enter your mail address' name="" id="" />
        </div>
        <div className='px-5 py-2 '>
            <input onChange={(e)=>setPassword(e.target.value)} className='bg-input text-foreground placeholder:text-muted-foreground border-b border-border outline-none px-2 py-1' type="password" placeholder='enter your password' name="" id="" />
        </div>
        <div className='px-5 py-2 '>
            <input onChange={(e)=>setRePassword(e.target.value)} className='bg-input text-foreground placeholder:text-muted-foreground border-b border-border outline-none px-2 py-1' type="password" placeholder='enter your re-password' name="" id="" />
        </div>
        <div className="Submit">
            <button onClick={handleSubmit} className='bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded m-5 cursor-pointer'>Submit</button>
        </div>
    </div>
      </div>
    </div>
  )
}

export default Register
