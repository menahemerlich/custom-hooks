import React, { useState } from 'react'

function useInterval(callback, intervalMs, enabled) {
    const [isRunning, setIsRunning] = useState(enabled)
    let myInerval
    function start() {
        setIsRunning(true)
        myInerval = setInterval(callback, intervalMs)
    }
    function stop() {
        setIsRunning(false)
        clearInterval(myInerval)
    }
    return { start, stop, isRunning }
}

export default useInterval
