import React, { useState } from 'react';

function Tabla() {
  const [valorBase, setValorBase] = useState("");
  const [valorLimite, setValorLimite] = useState("");
  const [filas, setFilas] = useState([]);

  const procesarTabla = () => {
    if (valorBase <= 0 || valorLimite <= 0) {
      alert("Ingresa solo números positivos");
      return;
    }

    const nuevosDatos = Array.from({ length: valorLimite }, (_, i) => {
      const multiplicador = i + 1;
      return `${valorBase} x ${multiplicador} = ${valorBase * multiplicador}`;
    });

    setFilas(nuevosDatos);
  };

  return (
    <div className="p-4 bg-white rounded shadow-sm text-dark">
      <h3>Calculadora de Tablas</h3>
      <label>Número base:</label><br />
      <input
        type="number"
        className="form-control mb-2"
        value={valorBase}
        onChange={(e) => setValorBase(e.target.value)}
      />

      <label>Límite:</label><br />
      <input
        type="number"
        className="form-control mb-2"
        value={valorLimite}
        onChange={(e) => setValorLimite(e.target.value)}
      />

      <button className="btn btn-primary mt-2" onClick={procesarTabla}>
        Generar tabla
      </button>

      <ul className="mt-3 list-group">
        {filas.map((linea, id) => (
          <li key={id} className="list-group-item">{linea}</li>
        ))}
      </ul>
    </div>
  );
}

export default Tabla;