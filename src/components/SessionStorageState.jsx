import React from 'react'
import useSessionStorageState from '../hooks/useSessionStorageState'

function SessionStorageState() {
  const { value, setValue, remove } = useSessionStorageState("Key", "hello")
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

export default SessionStorageState
