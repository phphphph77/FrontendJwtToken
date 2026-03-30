import { Link } from 'react-router-dom'
import '../styles/navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">MeuApp</div>
      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/adm">Administração</Link></li>
        <li><Link to="/contatos">Contatos</Link></li>
      </ul>
    </nav>
  )
}

export default Navbar