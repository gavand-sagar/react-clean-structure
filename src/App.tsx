import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { AppRoutes } from './components/AppRoutes'
import { GlobalContext } from './context/GlobalContext'

function App() {
  const [count, setCount] = useState(0)
  return (
    <>
      <GlobalContext value={{ value: count }}>
        <AppRoutes />
      </GlobalContext>
    </>
  )
}

export default App
