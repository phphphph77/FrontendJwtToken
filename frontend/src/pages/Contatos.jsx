import { useState } from 'react'
import '../styles/contatos.css'

function Contatos() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [enviado, setEnviado] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setEnviado(true)
    setNome('')
    setEmail('')
    setMensagem('')
  }

  return (
    <div className="contatos-container">
      <h1>Contatos</h1>
      {enviado && <p className="sucesso">Mensagem enviada com sucesso!</p>}
      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          placeholder="Seu nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Seu e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <textarea
          placeholder="Sua mensagem"
          value={mensagem}
          onChange={(e) => setMensagem(e.target.value)}
          rows={5}
          required
        />
        <button type="submit">Enviar</button>
      </form>
    </div>
  )
}

export default Contatos