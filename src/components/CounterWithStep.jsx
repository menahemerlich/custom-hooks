import React from 'react'
import useCounterWithStep from '../hooks/useCounterWithStep'

function CounterWithStep() {
    const { value, inc, dec, reset } = useCounterWithStep(0, 2)
    return (
        <div>
            <h1>{value}</h1>
            <button onClick={inc}
            >inc</button>
            <button onClick={dec}
            >dec</button>
            <button onClick={reset}
            >reset</button>
        </div>
    )
}

export default CounterWithStep
