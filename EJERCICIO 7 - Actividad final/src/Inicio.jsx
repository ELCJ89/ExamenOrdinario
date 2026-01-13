import { Link } from "react-router-dom";

function Inicio() {
  return (
    <div className="container mt-5">
      <div className="p-5 mb-4 bg-secondary rounded-3 text-white shadow text-center">
        <div className="container-fluid py-3">
          
          <p className="col-md-8 fs-4 mx-auto mt-3">
            Descubre información detallada sobre banderas, capitales, poblaciones y regiones de todo el mundo.
          </p>
          
          <hr className="my-4" />
          
          <p>
            Esta aplicación se conecta en tiempo real a una API pública para traerte los datos más actualizados.
          </p>
          
        </div>
      </div>

      <div className="row align-items-md-stretch">
        <div className="col-md-6 mb-3">
          <div className="h-100 p-4 text-white bg-dark border border-secondary rounded-3">
            <p>Accede a estadísticas de población y datos geográficos actualizados al instante.</p>
          </div>
        </div>
        <div className="col-md-6 mb-3">
          <div className="h-100 p-4 text-white bg-dark border border-secondary rounded-3">
            <p>Visualiza las banderas oficiales y escudos de cada nación en alta calidad.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Inicio;