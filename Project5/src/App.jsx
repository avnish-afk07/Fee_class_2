import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Contacts from './components/Contacts'
import Tabs from './components/Tabs'

function App() {
  const [count, setCount] = useState(0)

  return (
    <> 
      <Navbar></Navbar>
      <Contacts></Contacts>
      <Tabs></Tabs>
    </>
  )
}

export default App
