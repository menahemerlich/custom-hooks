import React from 'react'
import useTimeout from '../hooks/useTimeout'

function Timeout() {
    const {start, cancel, isScheduled} = useTimeout(()=>{
        console.log("hello timeout");
    }, 5000, true)
  return (
    <div>
      <h1>{isScheduled ? "yes":"on"}</h1>
      <button onClick={start}
      >start</button>
      <button onClick={cancel}>
        stop
      </button>
    </div>
  )
}

export default Timeout
