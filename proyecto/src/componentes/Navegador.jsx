import { NavLink } from 'react-router-dom'

export default function Navegador() {
  return (
    <nav className="navegador">
      <NavLink to="/">Inicio</NavLink>
      <NavLink to="/navidad">Navidad</NavLink>
      <NavLink to="/galeria">Galería</NavLink>
      <NavLink to="/deseos">Deseos</NavLink>
      <NavLink to="/receta">Receta</NavLink>
    </nav>
  )
}