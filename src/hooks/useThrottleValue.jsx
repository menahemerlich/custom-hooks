import { useEffect, useRef, useState } from 'react'

function useThrottleValue(value, delay = 1000) {
  const [throttledValue, setThrottledValue] = useState(value)
  const lastExecuted = useRef(0)
  const timeoutRef = useRef(null)

  useEffect(() => {
    const now = Date.now()
    const remaining = delay - (now - lastExecuted.current)
    if (remaining <= 0) {
      setThrottledValue(value)
      lastExecuted.current = now
    } else {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = setTimeout(() => {
        setThrottledValue(value)
        lastExecuted.current = Date.now()
      }, remaining)
    }
    return () => clearTimeout(timeoutRef.current)
  }, [value, delay])
  return throttledValue
}

export default useThrottleValue