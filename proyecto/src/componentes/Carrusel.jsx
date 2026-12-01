import { Carousel } from 'react-bootstrap'

const diapositivas = [
  { img: 'img1.jpeg', titulo: 'Árbol de Navidad', texto: 'El símbolo más tradicional' },
  { img: 'img2.jpeg', titulo: 'Luces y color', texto: 'Todo se ilumina en diciembre' },
  { img: 'img3.jpeg', titulo: 'Familia unida', texto: 'Lo más importante de la fiesta' },
]

export default function Carrusel() {
  return (
    <Carousel>
      {diapositivas.map((d, i) => (
        <Carousel.Item key={i}>
          <img className="d-block w-100" src={d.img} alt={d.titulo} />
          <Carousel.Caption>
            <h3>{d.titulo}</h3>
            <p>{d.texto}</p>
          </Carousel.Caption>
        </Carousel.Item>
      ))}
    </Carousel>
  )
}