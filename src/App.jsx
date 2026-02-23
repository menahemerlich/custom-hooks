import './App.css'
import Counter from './components/Counter'
import CounterWithStep from './components/CounterWithStep'
import DebouncedValue from './components/DebouncedValue'
import DocumentTitle from './components/DocumentTitle'
import Input from './components/Input'
import Interval from './components/Interval'
import LocalStorageState from './components/LocalStorageState'
import Previous from './components/Previous'
import SessionStorageState from './components/SessionStorageState'
import Textarea from './components/Textarea'
import ThrottleValue from './components/ThrottleValue'
import Timeout from './components/Timeout'
import Toggle from './components/Toggle'

function App() {  
  return (
    <>    
      <Toggle/>
      <Counter/>
      <CounterWithStep/>
      <Input/>
      <Textarea/>
      <LocalStorageState/>
      <SessionStorageState/>
      <Previous/>
      <DebouncedValue/>
      <ThrottleValue/>
      <Interval/>
      <Timeout/>
      <DocumentTitle/>
    </>
  )
}

export default App
