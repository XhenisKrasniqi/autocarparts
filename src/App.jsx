
import './App.css'
import Button from './components/Button'
import Input from './components/Input'

function App() {

    const OnClickEvent = () => {
    console.log("Button clicked")
  }
  const onChangeInput = () => {
    console.log("Input changed: ");
  }

  return (
    <div className="App">
      <h1>Hello World</h1>
      <Input
        id="username"
        placeholder="Enter your username"
        value=""
        onChange={onChangeInput}
        label="Username"
      />
      <Button children={<span>Submit</span>} onClick={OnClickEvent} />
    </div>
  )
}

export default App
