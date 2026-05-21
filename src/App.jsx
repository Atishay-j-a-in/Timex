import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'

import Stopwatch from './components/Stopwatch'
import Timer from './components/Timer'

function App() {
  const [currentPg, setCurrentPg] = useState(true) // true - stop watch , false - timer
  const handle=function(){
    setCurrentPg(!currentPg)
  }
  return (
   <div className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-black text-white flex flex-col items-center justify-center px-4 py-8">

  {/* Toggle Button */}
  <div className="mb-6 sm:mb-8">
    <button
      onClick={handle}
      className="
        w-full sm:w-auto
        px-6 sm:px-8
        py-3
        rounded-2xl
        border border-zinc-700
        bg-zinc-900/80
        backdrop-blur-md
        text-base sm:text-lg
        font-semibold
        tracking-wide
        shadow-xl
        hover:bg-zinc-800
        hover:border-zinc-500
        active:scale-95
        transition-all duration-300
      "
    >
      {currentPg ? "Switch to Timer" : "Switch to Stopwatch"}
    </button>
  </div>

  {/* Main Container */}
  <div
    className="
      w-full
      max-w-md sm:max-w-xl
      bg-zinc-900/70
      border border-zinc-800
      rounded-3xl
      shadow-2xl
      backdrop-blur-lg
      p-4 sm:p-6 md:p-8
    "
  >
    {currentPg ? <Stopwatch /> : <Timer />}
  </div>

</div>
  )
}

export default App
