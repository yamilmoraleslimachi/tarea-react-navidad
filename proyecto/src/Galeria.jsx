const imagenes = [
  { archivo: 'foto1.jpeg', descripcion: 'Árbol de Navidad' },
  { archivo: 'foto2.jpeg', descripcion: 'Regalos' },
  { archivo: 'foto3.jpeg', descripcion: 'Cena navideña' },
  { archivo: 'foto4.jpeg', descripcion: 'Luces' },
  { archivo: 'foto5.jpeg', descripcion: 'Adornos' },
  { archivo: 'foto6.jpeg', descripcion: 'Familia' },
]

export default function Galeria() {
  return (
    <div>
      <h2 className="mb-3">Galería</h2>
      <div className="row g-3">
        {imagenes.map((img, i) => (
          <div className="col-6 col-md-4" key={i}>
            <img
              src={`/${img.archivo}`}
              alt={img.descripcion}
              className="img-fluid rounded shadow-sm"
              style={{ width: '100%', height: '220px', objectFit: 'cover' }}
            />
            <p className="text-center mt-1">{img.descripcion}</p>
          </div>
        ))}
      </div>
    </div>
  )
}