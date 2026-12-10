import BackBtn from './BackBtn'

const Goals = () => {
  return (
    <div className='bg-background text-foreground min-h-screen'>
        <div className='text-2xl font-medium p-5'>
          Goals
        </div>
        <div className="backbtn p-5">
            <BackBtn/>
      </div>
    </div>
  )
}

export default Goals
