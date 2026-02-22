import React from 'react'
import usePrevious from '../hooks/usePrevious'

function Previous() {
    const {count, counter, prev} = usePrevious()
  return (
    <div>
      <h1>count: {count}</h1>
      <h1>prev: {prev}</h1>
      <button onClick={counter}
      >+</button>
    </div>
  )
}

export default Previous


