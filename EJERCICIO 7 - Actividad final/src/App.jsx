import Navbar from './Navbar'
import { Routes, Route } from 'react-router-dom'; 
import PaginaUno from './Pagina1'; 
import Inicio from './Inicio'

function App() {
  return (
    <>
      <div className="bg-secondary text-light min-vh-100">
        <Navbar />
        <div className="container mt-4"> 
            <Routes>
              <Route path="/" element={<Inicio />} />
              <Route path="/pagina1" element={<PaginaUno />} />
            </Routes>
        </div>
      </div>
      
    </>
  )
}

export default App