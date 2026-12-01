export default function Tarjeta({ emoji, titulo, texto, color = '#b71c1c' }) {
  return (
    <div className="card shadow-sm mb-3" style={{ borderTop: `5px solid ${color}` }}>
      <div className="card-body text-center">
        <div style={{ fontSize: '3rem' }}>{emoji}</div>
        <h4>{titulo}</h4>
        <p>{texto}</p>
      </div>
    </div>
  )
}