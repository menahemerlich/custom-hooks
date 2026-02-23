import React, { useState } from 'react'

function useTimeout(callback, delayMs, enabled) {
    const [isScheduled, setIsScheduled] = useState(enabled)
    let myTimeout
    function start(){
        setIsScheduled(true)
        console.log("started");
        myTimeout = setTimeout(callback, delayMs)
    }
    function cancel(){
        setIsScheduled(false)
        console.log("cenceled");
        clearTimeout(myTimeout)
    }
  return {start, cancel, isScheduled}
}

export default useTimeout
