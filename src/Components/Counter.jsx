import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)

  return <>
<div  className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400">
    <div className="bg-white/95 backdrop-blur-lg rounded-3xl shadow-2xl  p-10 w-full max-w-md">
<div className="text-center mb-8">
    <h1 className=" text-5xl font-bold bg-gradient-to-r from-purple-600 via-pink-800 bg-clip-text text-transparent mb-2 font-serif">
     counter App 
    </h1>
    <div className="bg-gradinent-to-r from-purple-100 to-pink-100 rounded-xl p-8 mb-8 text-center ">
        <p className='text-7xl bg-gradient-to-r from-purple-600 via-pink-500 bg-clip-text text-transparent font-serif  '>
    {count}
        </p>

</div>

    <div className=' space-y-3 font-serif '>
        <button onClick={()=>(setCount(count+1))} className='w-full px-6 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white  rounded-xl font-bold text-lg transform transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg'>
           <i className="fa-solid fa-plus"></i>Increase</button> 

         <button onClick={()=>(setCount(count-1))} className='w-full px-6 py-4  bg-gradient-to-r from-red-500 to-rose-600 text-white  rounded-xl font-bold text-lg transform transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg'>
            <i className="fa-solid fa-minus"></i>Dncrease</button>

          <button onClick={()=>(setCount(0))} className='w-full px-6 py-4 bg-gradient-to-r from-gray-600 to-gray-800 text-white  rounded-xl font-bold text-lg transform transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg'>
              <i className="fa-solid fa-rotate-left mr-2"></i>
            Reset</button>
        
    </div>


    

</div>


    </div>

</div>



  </>
}

export default Counter