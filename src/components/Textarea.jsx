import React from 'react'
import useTextarea from '../hooks/useTextarea'

function Textarea() {
    const { value, onChange, setValue, reset } = useTextarea("Hello")
    return (
        <div>
            <h1>{value}</h1>
            <textarea type="text" value={value} onChange={(e) => onChange(e)} />
            <button onClick={reset}
            >reset</button>
        </div>
    )
}

export default Textarea
