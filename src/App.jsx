
import './App.css'
import Button from './components/Button'
import Input from './components/Input'

function App() {


  return (
    <div className="App">
      <h1>Hello World</h1>
      <Input
        id="username"
        placeholder="Enter your username"
        value=""
        onChange={() => {}}
        label="Username"
      />
      <Button children={<span>Submit</span>} onClick={() => {}}   />
    </div>
  )
}

export default App
