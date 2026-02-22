import React from 'react'
import useInput from '../hooks/useInput'

function Input() {
    const { value, onChange, setValue, reset } = useInput(1234)
  return (
    <div>
        <h1>{value}</h1>
      <input type="text" value={value} onChange={(e)=> onChange(e)} />
      <button onClick={reset}
      >reset</button>
    </div>
  )
}

export default Input
