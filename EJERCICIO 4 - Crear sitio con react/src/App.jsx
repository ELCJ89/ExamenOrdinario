import Navbar from './Navbar'
import { Routes, Route } from 'react-router-dom'; 
import PaginaUno from './Pagina1'; 
import PaginaDos from './Pagina2';
import Inicio from './Inicio'

function App() {

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Inicio />} />
        
        <Route path="/pagina1" element={<PaginaUno />} />
        <Route path="/pagina2" element={<PaginaDos />} />
        
        <Route path="*" element={<h1>404 | No Encontrado</h1>} />
      </Routes>
    </>
  )
}

export default App
