import {useState} from 'react';
import './App.css';

const App = ()=>{
  const [count, setCount] = useState(0)
  const increase = ()=>{console.log("Button clicked"); setCount(count+1)};
  const decrease = ()=>{console.log("Button clicked"); setCount(count-1)};
  return(
    <>
    <div>
      <h1>Counting Number</h1>
      <p>Numbers: {count}</p>
    <button onClick={increase}>Increase Count</button>
    <button onClick={decrease}>Decrease Count</button>
    </div>
    </>
  )
}
export default App;