const BANCOS = ['Nación', 'Provincia', 'Hipotecario']

function ResultsTable({ promedios, resultados }) {
  return (
    <div className="card p-4 mt-4">
      <h5 className="mb-3">Resultados de inversión (capital $850.000)</h5>
      <table className="table table-bordered text-center">
        <thead className="table-light">
          <tr>
            <th>Banco</th>
            <th>Promedio anual (%)</th>
            <th>Anual</th>
            <th>Trimestral</th>
            <th>Mensual</th>
          </tr>
        </thead>
        <tbody>
          {BANCOS.map(banco => (
            <tr key={banco}>
              <td className="fw-bold align-middle">{banco}</td>
              <td className="align-middle">{promedios[banco].toFixed(2)}%</td>
              <td className="align-middle">${resultados[banco].anual.toFixed(2)}</td>
              <td className="align-middle">${resultados[banco].trimestral.toFixed(2)}</td>
              <td className="align-middle">${resultados[banco].mensual.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ResultsTable