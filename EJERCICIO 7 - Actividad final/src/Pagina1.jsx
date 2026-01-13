import { useState, useEffect } from "react"

function Pagina1() {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true);
    const [selectedCountry, setSelectedCountry] = useState(null);
    const [selectedRegion, setSelectedRegion] = useState('All'); 
    
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const regions = ['All', 'Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];
    const apiUrl = 'https://restcountries.com/v3.1/all?fields=name,flags,population,capital,region,languages,currencies';

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(apiUrl);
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

    const filteredData = data.filter(country => {
        if (selectedRegion === 'All') {
            return true;
        }
        return country.region === selectedRegion;
    });
    
    const handleRegionChange = (region) => {
        setSelectedRegion(region);
        setIsDropdownOpen(false); 
    };
    
    const toggleDropdown = () => {
        setIsDropdownOpen(prev => !prev);
    };
    
    const handleShowDetails = (countryData) => {
        setSelectedCountry(countryData);
    };

    const handleCloseModal = () => {
        setSelectedCountry(null);
    };

    const getModalDetails = (country) => {
        const languageNames = country.languages ? Object.values(country.languages).join(', ') : 'N/A';
        const currencyNames = country.currencies 
            ? Object.values(country.currencies).map(c => `${c.name} (${c.symbol || 'N/S'})`).join(', ') 
            : 'N/A';
        const capital = country.capital ? country.capital.join(', ') : 'N/A';
        const nativeName = country.name.nativeName 
            ? Object.values(country.name.nativeName)[0].official
            : 'N/A';

        return { languageNames, currencyNames, capital, nativeName };
    };

    return (
        <>
            <div className="d-flex justify-content-end mb-4">

                <div className={`dropdown ${isDropdownOpen ? 'show' : ''}`}>
                    <button 
                        className="btn btn-dark dropdown-toggle" 
                        type="button" 
                        onClick={toggleDropdown}
                        aria-expanded={isDropdownOpen}
                    >
                        Filtrar por region: {selectedRegion}
                    </button>
                    <ul className={`dropdown-menu ${isDropdownOpen ? 'show' : ''}`}>
                        {regions.map(region => (
                            <li key={region}>
                                <a 
                                    className={`dropdown-item ${selectedRegion === region ? 'active' : ''}`} 
                                    href="#"
                                    onClick={(e) => {
                                        e.preventDefault(); 
                                        handleRegionChange(region);
                                    }}
                                >
                                    {region}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-5 g-4 d-flex justify-content-center">
                {
                    filteredData.map((item) => (
                        <div key={item.name.common} className="col">
                            <div className="card h-100 shadow-sm">
                                <div style={{ height: '150px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <img 
                                        src={item.flags.svg} 
                                        className="card-img-top p-3" 
                                        alt={`Bandera de ${item.name.common}`} 
                                        style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
                                    />
                                </div>
                                <div className="card-body d-flex flex-column">
                                    <h5 className="card-title text-primary">{ item.name.common }</h5>
                                    <h6 className="card-subtitle mb-2 text-muted">{ item.name.official }</h6>
                                    
                                    <ul className="list-group list-group-flush flex-grow-1">
                                    <li className="list-group-item">
                                        <strong>Población:</strong> { item.population.toLocaleString() }
                                    </li>
                                    <li className="list-group-item">
                                        <strong>Región:</strong> { item.region }
                                    </li>
                                    </ul>

                                    <div className="mt-auto pt-3">
                                    <button 
                                        type="button"
                                        className="btn btn-sm btn-info w-100 text-white"
                                        onClick={() => handleShowDetails(item)}
                                    >
                                        Más Detalles
                                    </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>
            
            {selectedCountry && (
                <div 
                    className="modal fade show" 
                    style={{ display: 'block' }} 
                    tabIndex="-1" 
                    role="dialog"
                    onClick={handleCloseModal} 
                >
                    <div className="modal-dialog modal-dialog-centered" role="document" onClick={e => e.stopPropagation()}>
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">{selectedCountry.name.common} - Detalles</h5>
                                <button type="button" className="btn-close" aria-label="Close" onClick={handleCloseModal}></button>
                            </div>
                            <div className="modal-body">
                                <div className="d-flex align-items-center mb-3">
                                    <img src={selectedCountry.flags.svg} alt={`Bandera de ${selectedCountry.name.common}`} style={{ width: '60px', height: 'auto', marginRight: '15px', border: '1px solid #ccc' }}/>
                                    <h3 className="mb-0">{selectedCountry.name.official}</h3>
                                </div>
                                
                                <ul className="list-group list-group-flush">
                                    <li className="list-group-item">
                                        <strong>Nombre Nativo:</strong> {getModalDetails(selectedCountry).nativeName}
                                    </li>
                                    <li className="list-group-item">
                                        <strong>Capital:</strong> {getModalDetails(selectedCountry).capital}
                                    </li>
                                    <li className="list-group-item">
                                        <strong>Región:</strong> {selectedCountry.region}
                                    </li>
                                    <li className="list-group-item">
                                        <strong>Población:</strong> {selectedCountry.population.toLocaleString()}
                                    </li>
                                    <li className="list-group-item">
                                        <strong>Idioma(s):</strong> {getModalDetails(selectedCountry).languageNames}
                                    </li>
                                    <li className="list-group-item">
                                        <strong>Moneda(s):</strong> {getModalDetails(selectedCountry).currencyNames}
                                    </li>
                                </ul>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>Cerrar</button>
                                <a 
                                    href={`https://es.wikipedia.org/wiki/${selectedCountry.name.common}`} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="btn btn-primary"
                                >
                                    Ver en Wikipedia
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            {selectedCountry && <div className="modal-backdrop fade show"></div>}
        </>
    )
}
export default Pagina1