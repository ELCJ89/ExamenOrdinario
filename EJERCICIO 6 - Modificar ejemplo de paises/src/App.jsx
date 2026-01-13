import { useState, useEffect } from "react"

function App() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true);
  
  const apiUrl = 'https://restcountries.com/v3.1/all?fields=name,flags,population,capital,region,subregion,languages,currencies,area';

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error("Error: ", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <h2 style={{ textAlign: 'center' }}>Cargando datos...</h2>;
  if (data.length === 0) return <h2>No se encontraron datos de países.</h2>;

  return (
    <>
      <h1 style={{ textAlign: 'center' }}>Tabla de Paises Usando una API</h1>
      <table border="1" style={{ width: '95%', margin: '20px auto', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f2f2f2' }}>
            <th>Bandera</th>
            <th>Nombre Común</th>
            <th>Capital</th>
            <th>Región</th>
            <th>Subregión</th>
            <th>Área (km²)</th>
            <th>Idioma</th>
            <th>Moneda</th>
            <th>Población</th>
          </tr>
        </thead>
        <tbody>
          {
            data.map((item) => {
              let currencyNames = 'N/A';
              if (item.currencies) {
                currencyNames = Object.values(item.currencies)
                .map(currency => currency.name)
                .join(', ');
              }
              let languageNames = 'N/A';
              if (item.languages) {
                languageNames = Object.values(item.languages).join(', ');
              }
              return (
                <tr key={item.name.common}>
                  <td style={{ textAlign: 'center' }}>
                    <img src={item.flags.svg} alt={item.name.common} style={{ width: '50px', height: 'auto' }}/>
                  </td>
                  <td>{ item.name.common }</td>
                  <td>{ item.capital ? item.capital.join(', ') : 'N/A' }</td>
                  <td>{ item.region }</td>
                  <td>{ item.subregion || 'N/A' }</td>
                  <td>{ item.area ? item.area.toLocaleString() : '0' }</td>
                  <td>{ languageNames }</td>
                  <td>{ currencyNames }</td>
                  <td>{ item.population.toLocaleString() }</td>
                </tr>
              );
            })
          }
        </tbody>
      </table>
    </>
  )
}

export default App