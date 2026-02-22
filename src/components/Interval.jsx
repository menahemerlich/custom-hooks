import React from 'react'
import useInterval from '../hooks/useInterval'

function Interval() {
  const {start, stop, isRunning} = useInterval(()=>{
    console.log("hello");
    
  }, 1000, true)
  return (
    <div>
      <h1>{isRunning ? "yes":"on"}</h1>
      <button onClick={start}
      >start</button>
      <button onClick={stop}>
        stop
      </button>
    </div>
  )
}

export default Interval
