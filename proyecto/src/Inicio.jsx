import Tarjeta from './componentes/Tarjeta.jsx'

export default function Inicio() {
  return (
    <div>
      <h2>¡Bienvenido!</h2>
      <p>Disfruta de esta página dedicada a la época más hermosa del año.</p>
      <div className="row">
        <div className="col-md-6">
          <Tarjeta emoji="" titulo="Regalos" texto="La Navidad es tiempo de dar y compartir." />
        </div>
        <div className="col-md-6">
          <Tarjeta emoji="" titulo="Esperanza" texto="Que tu hogar se llene de paz y alegría." color="#1b5e20" />
        </div>
      </div>
    </div>
  )
}