import './App.css'
import Calculadora from './components/calculadora/Calculadora'
import { useState, useEffect } from 'react'

function App() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
  }, [dark]);

  return (
    <div className='container-geral'>
      <header className='cabecalho'>
        <h1>Calculadora React</h1>

        <span>Light</span>
        <label className='switch'>
          <input type="checkbox" onChange={() => setDark(!dark)}/>
          <span className="slider"></span>
        </label>
        <span>Dark</span>
      </header>
      <main className='corpo'>
        <Calculadora></Calculadora>
      </main>
      <footer className='rodape'>
        <p>&copy; 2026 - Desenvolvido por Yuri Seixas Bessa</p>
      </footer>
    </div>
  )
}

export default App
