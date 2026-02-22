import React from 'react'
import useToggle from '../hooks/useToggle'

function Toggle() {
    const { value, toggle, setTrue, setFalse } = useToggle(true)

    return (
        <div>
            <h1>{value.toString()}</h1>
            <button onClick={toggle}
            >toggle</button>
            <button onClick={setTrue}
            >true</button>
            <button onClick={setFalse}
            >false</button>
        </div>
    )
}

export default Toggle
