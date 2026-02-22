import React, { useState } from 'react'

function usePrevious() {
    const [count, setCount] = useState(0)
    const [prev, setPrev] = useState(count)
    function counter(){
        setPrev(count)
        setCount(count + 1)
    }
  return {count, counter, prev}
}

export default usePrevious
