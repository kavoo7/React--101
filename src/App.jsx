
import User from './components/User'
import Hobbies from './components/hobbies'
import About from './components/about'
import './App.css'

function App() {
  return (
    <>
      <div>ROOT COMPONENT</div>
      <User name="Cornelius Kavoo" />
      <Hobbies />
      <About />
    </>
  )
}

export default App
