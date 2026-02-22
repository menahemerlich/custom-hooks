import React from 'react'
import useLocalStorageState from '../hooks/useLocalStorageState'

function LocalStorageState() {
    const { value, setValue, remove } = useLocalStorageState("Key", "hello")
    return (
        <div>
            <h1>{value}</h1>
            <input type="text" value={value} onChange={(e) => {
                setValue(e.target.value)
            }} />
            <button onClick={remove}>remove</button>
        </div>
    )
}

export default LocalStorageState
