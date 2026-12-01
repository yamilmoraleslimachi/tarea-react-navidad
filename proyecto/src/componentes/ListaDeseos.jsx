import { useState } from 'react'

export default function ListaDeseos() {
  const [regalo, setRegalo] = useState('')
  const [lista, setLista] = useState([])

  const agregar = () => {
    if (regalo.trim() === '') return
    setLista([...lista, regalo])
    setRegalo('')
  }

  const quitar = (indice) => setLista(lista.filter((_, i) => i !== indice))

  return (
    <div>
      <div className="input-group mb-3">
        <input
          className="form-control"
          placeholder="Escribe un regalo..."
          value={regalo}
          onChange={(e) => setRegalo(e.target.value)}
        />
        <button className="btn btn-success" onClick={agregar}>Agregar</button>
      </div>
      <p>Total de regalos: <strong>{lista.length}</strong></p>
      <ul className="list-group">
        {lista.map((item, i) => (
          <li key={i} className="list-group-item d-flex justify-content-between">
             {item}
            <button className="btn btn-sm btn-danger" onClick={() => quitar(i)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  )
}