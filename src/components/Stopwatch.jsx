import React, { useRef, useState } from 'react'

const Stopwatch = () => {
   const timeRef= useRef(null)
   const [count,setCount] = useState(0)
   const start= ()=>{
    if(timeRef.current) return 

    timeRef.current=setInterval(()=>{
     setCount((prev)=>prev+1)
    },1000)
   }
   const stop=()=>{
    clearInterval(timeRef.current)
    timeRef.current = null
   }
   const reset = ()=>{
    stop()
    setCount(0)
   }
   const hours = Math.floor(count / 3600);
  const minutes = Math.floor((count % 3600) / 60);
  const seconds = count % 60;

  // add leading zero
  const format = (value) => String(value).padStart(2, "0");


  return (
   <div className="min-h-screen flex items-center justify-center px-4 py-8">

  <div
    className="
      w-full
      max-w-sm sm:max-w-md
      bg-zinc-900
      border border-zinc-800
      rounded-3xl
      shadow-2xl
      p-6 sm:p-8 md:p-10
      text-center
    "
  >

    {/* Heading */}
    <h2
      className="
        text-xl sm:text-2xl
        font-semibold
        tracking-wide
        text-zinc-300
        mb-6
      "
    >
      Stopwatch
    </h2>

    {/* Timer */}
    <h1
      className="
        text-4xl sm:text-6xl md:text-7xl
        font-bold
        tracking-wider
        mb-8
        font-mono
        break-all
      "
    >
      {format(hours)}:
      {format(minutes)}:
      {format(seconds)}
    </h1>

    {/* Buttons */}
    <div
      className="
        flex
        flex-col sm:flex-row
        justify-center
        gap-4
      "
    >

      <button
        onClick={start}
        className="
          w-full sm:w-auto
          bg-green-500
          hover:bg-green-600
          transition-all duration-200
          px-5 py-3
          rounded-xl
          font-medium
          shadow-lg
          active:scale-95
        "
      >
        Start
      </button>

      <button
        onClick={stop}
        className="
          w-full sm:w-auto
          bg-yellow-500
          hover:bg-yellow-600
          transition-all duration-200
          px-5 py-3
          rounded-xl
          font-medium
          shadow-lg
          active:scale-95
        "
      >
        Stop
      </button>

      <button
        onClick={reset}
        className="
          w-full sm:w-auto
          bg-red-500
          hover:bg-red-600
          transition-all duration-200
          px-5 py-3
          rounded-xl
          font-medium
          shadow-lg
          active:scale-95
        "
      >
        Reset
      </button>

    </div>
  </div>
</div>
  )
}

export default Stopwatch
