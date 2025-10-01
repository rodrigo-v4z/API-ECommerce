import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <nav className="navig">
        E Commerce
        <ul className="navig_itens">
          <li>Cadastre-se</li>
          <li>Login</li>
          <li>Meu carrinho</li>
        </ul>
      </nav>
    </>
  )
}

export default App
