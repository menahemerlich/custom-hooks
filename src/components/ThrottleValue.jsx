import { useState } from 'react'
import useThrottleValue from '../hooks/useThrottleValue'

function ThrottleValue() {
  const [inputValue, setInputValue] = useState('')
  const throttledValue = useThrottleValue(inputValue, 1000)
  return (
    <div>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />

      <p>Throttled: {throttledValue}</p>
    </div>
  )
}

export default ThrottleValue