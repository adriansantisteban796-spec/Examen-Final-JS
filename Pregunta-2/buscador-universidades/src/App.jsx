import { useState, useEffect } from "react";

function App() {
  const [universidades, setUniversidades] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const obtenerUniversidades = async () => {
      try {
        setCargando(true);
        setError(null);

        const respuesta = await fetch("/api-universidades/search?country=Peru");

        if (!respuesta.ok) {
          throw new Error(`Error HTTP: ${respuesta.status}`);
        }

        const datos = await respuesta.json();
        setUniversidades(datos);
      } catch (err) {
        setError(
          "No se pudo cargar la lista de universidades. Verifica tu conexión o el acceso HTTP/HTTPS."
        );
        console.error(err);
      } finally {
        setCargando(false);
      }
    };

    obtenerUniversidades();
  }, []);

  const universidadesFiltradas = universidades.filter((uni) =>
    uni.name.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: "800px", margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Universidades del Perú</h1>

      <input
        type="text"
        placeholder="Buscar universidad por nombre (ej. Tecnológica, San Marcos)..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          fontSize: "16px",
          marginBottom: "1.5rem",
          boxSizing: "border-box",
        }}
      />

      {cargando && <p>Cargando...</p>}

      {error && <p style={{ color: "red", fontWeight: "bold" }}>{error}</p>}

      {!cargando && !error && (
        <>
          <p>Mostrando {universidadesFiltradas.length} resultados</p>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {universidadesFiltradas.map((uni, index) => (
              <li
                key={`${uni.name}-${index}`}
                style={{
                  border: "1px solid #ddd",
                  borderRadius: "6px",
                  padding: "12px",
                  marginBottom: "10px",
                }}
              >
                <strong>{uni.name}</strong>
                <br />
                <span>País: {uni.country} ({uni.alpha_two_code})</span>
                <br />
                {uni.web_pages && uni.web_pages.length > 0 && (
                  <a href={uni.web_pages[0]} target="_blank" rel="noreferrer">
                    {uni.web_pages[0]}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default App;