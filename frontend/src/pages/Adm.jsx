import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const API = import.meta.env.VITE_API_URL

function Adm() {
  const [nome, setNome] = useState('')
  const [login, setLogin] = useState('')
  const [senha, setSenha] = useState('')
  const [msg, setMsg] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      navigate('/')
    }
  }, [navigate])

  const handleRegister = async (e) => {
    e.preventDefault()
    setMsg('')

    try {
      const token = localStorage.getItem('token')

      await axios.post(
        `${API}/register`,
        {
          nome,
          login,
          senha
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setMsg('Usuário cadastrado com sucesso!')
      setNome('')
      setLogin('')
      setSenha('')
    } catch (error) {
      setMsg('Erro ao cadastrar usuário.')
    }
  }

  const sair = () => {
    localStorage.removeItem('token')
    navigate('/')
  }

  return (
    <div className="adm-container">
      <h1>Área Administrativa</h1>

      <form className="form" onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Digite o nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Digite o login"
          value={login}
          onChange={(e) => setLogin(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Digite a senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          required
        />

        {msg && <p className="msg">{msg}</p>}

        <button type="submit">Cadastrar</button>
        <button type="button" onClick={sair}>Sair</button>
      </form>
    </div>
  )
}

export default Adm