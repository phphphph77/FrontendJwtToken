import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const API = import.meta.env.VITE_API_URL

function Home() {
  const [login, setLogin] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    setErro('')

    try {
      const response = await axios.post(`${API}/login`, {
        login,
        senha
      })

      const token =
        response.data?.token ||
        response.data?.accessToken ||
        response.data?.jwt

      if (token) {
        localStorage.setItem('token', token)
      }

      navigate('/adm')
    } catch (error) {
      setErro('Email ou senha inválidos.')
    }
  }

  return (
    <div className="page-container">
      <h1>Login</h1>

      <form className="form" onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Digite seu login"
          value={login}
          onChange={(e) => setLogin(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Digite sua senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          required
        />

        {erro && <p className="erro">{erro}</p>}

        <button type="submit">Entrar</button>
      </form>
    </div>
  )
}

export default Home