import React, { useRef } from 'react'
import { useState } from 'react'

const Timer = () => {
    const [hours, setHours] = useState("0");
    const [minutes, setMinutes] = useState("0");
    const [seconds, setSeconds] = useState("0");
    const timeRef = useRef(null)
    const [total, setTotal] = useState(0)
    const hoursTimer = Math.floor(total / 3600);
    const minutesTimer = Math.floor((total % 3600) / 60);
    const secondsTimer = total % 60;
    const start = () => {
        if (timeRef.current) return
        
        const totalSeconds = Number(hours) * 3600 +
            Number(minutes) * 60 +
            Number(seconds);
        if (total=== 0) {
            setTotal(totalSeconds)
            timeRef.current = setInterval(() => {
                setTotal((prev) => {
                    if (prev <= 1) {
                        clearInterval(timeRef.current);
                        timeRef.current = null;
                        return 0;
                    }
                    return prev - 1;
                }
    
                )
            }, 1000)
        }
        else{
             timeRef.current = setInterval(() => {
                setTotal((prev) => {
                    if (prev <= 1) {
                        clearInterval(timeRef.current);
                        timeRef.current = null;
                        return 0;
                    }
                    return prev - 1;
                }
    
                )
            }, 1000)
        }



    }
    const reset = () => {
        stop()
        setTotal(0)
    }
    const stop = () => {
        clearInterval(timeRef.current)
        timeRef.current = null
    }
    const format = (value) => String(value).padStart(2, "0");

    return (
        <div className="min-h-screen bg-black flex items-center justify-center text-white px-4 py-8">

  <div
    className="
      w-full
      max-w-sm sm:max-w-md md:max-w-lg
      bg-zinc-900
      border border-zinc-800
      rounded-3xl
      shadow-2xl
      p-5 sm:p-8
    "
  >

    {/* Heading */}
    <h1
      className="
        text-2xl sm:text-3xl
        font-bold
        text-center
        mb-8
        tracking-wide
      "
    >
      Countdown Timer
    </h1>

    {/* Select Inputs */}
    <div
      className="
        flex
        flex-col sm:flex-row
        justify-center
        items-center
        gap-4 sm:gap-6
        mb-10
      "
    >

      {/* Hours */}
      <div className="flex flex-col items-center w-full sm:w-auto">
        <label className="text-sm text-zinc-400 mb-2">
          Hours
        </label>

        <select
          name="hr"
          value={hours}
          onChange={(e) => setHours(e.target.value)}
          className="
            w-full sm:w-auto
            bg-zinc-800
            border border-zinc-700
            rounded-xl
            px-4 py-3
            text-xl sm:text-2xl
            font-mono
            outline-none
            hover:border-zinc-500
            transition
          "
        >
          {[...Array(24)].map((_, id) => (
            <option className="bg-black" key={id} value={id}>
              {String(id).padStart(2, "0")}
            </option>
          ))}
        </select>
      </div>

      {/* Minutes */}
      <div className="flex flex-col items-center w-full sm:w-auto">
        <label className="text-sm text-zinc-400 mb-2">
          Minutes
        </label>

        <select
          name="min"
          value={minutes}
          onChange={(e) => setMinutes(e.target.value)}
          className="
            w-full sm:w-auto
            bg-zinc-800
            border border-zinc-700
            rounded-xl
            px-4 py-3
            text-xl sm:text-2xl
            font-mono
            outline-none
            hover:border-zinc-500
            transition
          "
        >
          {[...Array(60)].map((_, id) => (
            <option className="bg-black" key={id} value={id}>
              {String(id).padStart(2, "0")}
            </option>
          ))}
        </select>
      </div>

      {/* Seconds */}
      <div className="flex flex-col items-center w-full sm:w-auto">
        <label className="text-sm text-zinc-400 mb-2">
          Seconds
        </label>

        <select
          name="sec"
          value={seconds}
          onChange={(e) => setSeconds(e.target.value)}
          className="
            w-full sm:w-auto
            bg-zinc-800
            border border-zinc-700
            rounded-xl
            px-4 py-3
            text-xl sm:text-2xl
            font-mono
            outline-none
            hover:border-zinc-500
            transition
          "
        >
          {[...Array(60)].map((_, id) => (
            <option className="bg-black" key={id} value={id}>
              {String(id).padStart(2, "0")}
            </option>
          ))}
        </select>
      </div>

    </div>

    {/* Timer */}
    <div className="text-center mb-10 overflow-hidden">

      <h1
        className="
          text-4xl sm:text-6xl md:text-7xl
          font-bold
          font-mono
          tracking-normal sm:tracking-widest
          drop-shadow-lg
          break-all
        "
      >
        {format(hoursTimer)}:
        {format(minutesTimer)}:
        {format(secondsTimer)}
      </h1>

    </div>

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
          active:scale-95
          transition-all duration-200
          px-6 py-3
          rounded-2xl
          font-semibold
          shadow-lg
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
          active:scale-95
          transition-all duration-200
          px-6 py-3
          rounded-2xl
          font-semibold
          shadow-lg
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
          active:scale-95
          transition-all duration-200
          px-6 py-3
          rounded-2xl
          font-semibold
          shadow-lg
        "
      >
        Reset
      </button>

    </div>

  </div>
</div>
    )
}

export default Timer
