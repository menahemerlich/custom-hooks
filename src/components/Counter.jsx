import React from 'react'
import useCounter from '../hooks/useCounter'

function Counter() {
    const { value, inc, dec, reset } = useCounter(0)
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

export default Counter
