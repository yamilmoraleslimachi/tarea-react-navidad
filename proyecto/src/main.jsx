import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Container, Row, Col } from 'react-bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'

import Inicio from './Inicio.jsx'
import Navidad from './Navidad.jsx'
import Galeria from './Galeria.jsx'
import Deseos from './Deseos.jsx'
import Receta from './Receta.jsx'
import Titulo from './componentes/Titulo.jsx'
import Navegador from './componentes/Navegador.jsx'
import Redes from './componentes/Redes.jsx'
import Pie from './componentes/Pie.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Titulo />
      <Navegador />
      <Container fluid className="mt-3">
        <Row>
          <Col md={9}>
            <Routes>
              <Route path="/" element={<Inicio />} />
              <Route path="/navidad" element={<Navidad />} />
              <Route path="/galeria" element={<Galeria />} />
              <Route path="/deseos" element={<Deseos />} />
              <Route path="/receta" element={<Receta />} />
            </Routes>
          </Col>
          <Col md={3}>
            <Redes />
          </Col>
        </Row>
      </Container>
      <Pie />
    </BrowserRouter>
  </StrictMode>
)